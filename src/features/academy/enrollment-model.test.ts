import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DEFAULT_DEMO_HOLD_MS,
  availableSeats,
  cancelBooking,
  getBookingStatus,
  reserveSeat,
  resolvePayment,
  type DemoBooking,
  type DemoCourseGroup,
} from "./enrollment-model.ts";

const group: DemoCourseGroup = { id: "group-a", capacity: 1 };
const other: DemoCourseGroup = { id: "group-b", capacity: 1 };
const empty: readonly DemoBooking[] = Object.freeze([]);
const bookingId = "demo-1";

function reserve(now = 100, holdMs = 50) {
  return reserveSeat(group, empty, { bookingId, now, holdMs });
}

test("the demo claims the last available seat once and leaves group B unchanged", () => {
  const first = reserve();
  assert.equal(first.code, "reserved");
  assert.equal(first.booking?.simulation, true);
  assert.equal(first.booking?.expiresAt, 150);
  assert.equal(availableSeats(group, first.bookings, 101), 0);
  assert.equal(availableSeats(other, first.bookings, 101), 1);

  const second = reserveSeat(group, first.bookings, { bookingId: "demo-2", now: 101 });
  assert.equal(second.code, "full");
  assert.strictEqual(second.bookings, first.bookings);
  assert.equal(empty.length, 0);
});

test("repeated reserve requests keep the original seat and do not extend its deadline", () => {
  const first = reserve();
  const repeated = reserveSeat(group, first.bookings, { bookingId, now: 110, holdMs: 5000 });
  assert.equal(repeated.code, "existing");
  assert.strictEqual(repeated.bookings, first.bookings);
  assert.strictEqual(repeated.booking, first.booking);
  assert.equal(repeated.booking?.expiresAt, 150);

  const otherGroup = reserveSeat(other, first.bookings, { bookingId, now: 110 });
  assert.equal(otherGroup.code, "conflict");
  assert.equal(otherGroup.booking, undefined);
});

test("a hold expires at its boundary; a stale approval cannot take a reassigned seat", () => {
  const first = reserve();
  assert.ok(first.booking);
  assert.equal(getBookingStatus(first.booking, 149), "reserved");
  assert.equal(availableSeats(group, first.bookings, 149), 0);
  assert.equal(getBookingStatus(first.booking, 150), "expired");
  assert.equal(availableSeats(group, first.bookings, 150), 1);

  const second = reserveSeat(group, first.bookings, { bookingId: "demo-2", now: 150 });
  assert.equal(second.code, "reserved");
  assert.equal(second.bookings[0].status, "expired");
  assert.equal(first.booking.status, "reserved");
  assert.equal(availableSeats(group, second.bookings, 151), 0);

  const late = resolvePayment(second.bookings, {
    bookingId,
    eventId: "late",
    outcome: "approved",
    now: 151,
  });
  assert.equal(late.code, "expired");
  assert.equal(late.booking?.paymentEvents.length, 0);
  assert.strictEqual(late.bookings, second.bookings);
});

test("a declined payment holds the seat for a simulated retry without prolonging the hold", () => {
  const first = reserve();
  const decline = resolvePayment(first.bookings, {
    bookingId,
    eventId: "attempt-a",
    outcome: "declined",
    now: 110,
  });
  assert.equal(decline.code, "payment_declined");
  assert.deepEqual(
    decline.booking?.paymentEvents.map((event) => event.outcome),
    ["declined"],
  );
  assert.equal(decline.booking?.expiresAt, 150);
  assert.equal(availableSeats(group, decline.bookings, 149), 0);
  assert.equal(availableSeats(group, decline.bookings, 150), 1);

  const approval = resolvePayment(decline.bookings, {
    bookingId,
    eventId: "attempt-b",
    outcome: "approved",
    now: 140,
  });
  assert.equal(approval.code, "confirmed");
  assert.equal(approval.booking?.status, "confirmed");
  assert.equal(availableSeats(group, approval.bookings, 151), 0);
  assert.deepEqual(
    approval.booking?.paymentEvents.map((event) => event.outcome),
    ["declined", "approved"],
  );
});

test("the first outcome for an event wins; new events cannot overwrite confirmation", () => {
  const first = reserve();
  const declined = resolvePayment(first.bookings, {
    bookingId,
    eventId: "evt-1",
    outcome: "declined",
    now: 110,
  });
  const duplicate = resolvePayment(declined.bookings, {
    bookingId,
    eventId: "evt-1",
    outcome: "approved",
    now: 120,
  });
  assert.equal(duplicate.code, "duplicate_event");
  assert.strictEqual(duplicate.bookings, declined.bookings);

  const approved = resolvePayment(duplicate.bookings, {
    bookingId,
    eventId: "evt-2",
    outcome: "approved",
    now: 121,
  });
  const duplicateApproval = resolvePayment(approved.bookings, {
    bookingId,
    eventId: "evt-2",
    outcome: "approved",
    now: 122,
  });
  assert.equal(duplicateApproval.code, "duplicate_event");
  assert.strictEqual(duplicateApproval.bookings, approved.bookings);

  const fresh = resolvePayment(approved.bookings, {
    bookingId,
    eventId: "evt-3",
    outcome: "declined",
    now: 123,
  });
  assert.equal(fresh.code, "unchanged");
  assert.strictEqual(fresh.bookings, approved.bookings);
});

test("cancelling an unpaid spot releases it without a simulated refund", () => {
  const first = reserve();
  const cancelled = cancelBooking(first.bookings, { bookingId, now: 110 });
  assert.equal(cancelled.code, "cancelled");
  assert.equal(cancelled.booking?.refund, "not_applicable");
  assert.equal(availableSeats(group, cancelled.bookings, 111), 1);
  const after = resolvePayment(cancelled.bookings, {
    bookingId,
    eventId: "evt-after-cancel",
    outcome: "approved",
    now: 112,
  });
  assert.equal(after.code, "unchanged");
  assert.strictEqual(after.bookings, cancelled.bookings);
});

test("cancelling confirmation records one simulated refund and releases the spot", () => {
  const first = reserve();
  const approved = resolvePayment(first.bookings, {
    bookingId,
    eventId: "evt-approved",
    outcome: "approved",
    now: 103,
  });
  const cancelled = cancelBooking(approved.bookings, { bookingId, now: 151 });
  assert.equal(cancelled.code, "cancelled");
  assert.equal(cancelled.booking?.refund, "simulated");
  assert.equal(cancelled.booking?.simulation, true);
  assert.equal(availableSeats(group, cancelled.bookings, 152), 1);

  const repeated = cancelBooking(cancelled.bookings, { bookingId, now: 153 });
  assert.equal(repeated.code, "unchanged");
  assert.strictEqual(repeated.bookings, cancelled.bookings);
  assert.equal(repeated.booking?.paymentEvents.length, 1);
});

test("cancelling an already expired reservation does not turn it into a refund", () => {
  const first = reserve();
  const cancelled = cancelBooking(first.bookings, { bookingId, now: 150 });
  assert.equal(cancelled.code, "expired");
  assert.equal(cancelled.booking?.refund, "not_applicable");
  assert.equal(cancelled.booking?.status, "expired");
});

test("a new demo uses the default hold and rejects invalid input without inventory changes", () => {
  assert.equal(
    reserveSeat(group, empty, { bookingId, now: 0 }).booking?.expiresAt,
    DEFAULT_DEMO_HOLD_MS,
  );
  assert.equal(reserveSeat(group, empty, { bookingId, now: 0, holdMs: 0 }).code, "invalid");
  assert.equal(reserveSeat({ ...group, capacity: 0 }, empty, { bookingId, now: 0 }).code, "full");
  assert.equal(availableSeats({ ...group, capacity: NaN }, empty, 0), 0);
  assert.equal(cancelBooking(empty, { bookingId, now: 110 }).code, "not_found");
  assert.equal(
    resolvePayment(empty, {
      bookingId,
      eventId: "evt-unknown",
      outcome: "approved",
      now: 100,
    }).code,
    "not_found",
  );
});
