// In-memory demo only. Pass every resulting bookings snapshot to the next
// transition. This does not reserve shared inventory or exchange money.
export const DEFAULT_DEMO_HOLD_MS = 10 * 60 * 1000;

export type PaymentOutcome = "approved" | "declined";
export type DemoBookingStatus =
  | "reserved"
  | "payment_declined"
  | "confirmed"
  | "cancelled"
  | "expired";

export type DemoCourseGroup = Readonly<{
  id: string;
  capacity: number;
}>;

type DemoPaymentEvent = Readonly<{
  id: string;
  outcome: PaymentOutcome;
  at: number;
}>;

export type DemoBooking = Readonly<{
  id: string;
  groupId: string;
  simulation: true;
  status: DemoBookingStatus;
  reservedAt: number;
  expiresAt: number;
  paymentEvents: readonly DemoPaymentEvent[];
  refund: "not_applicable" | "simulated";
}>;

export type DemoBookingResult = Readonly<{
  bookings: readonly DemoBooking[];
  booking: DemoBooking | undefined;
  code:
    | "reserved"
    | "confirmed"
    | "payment_declined"
    | "cancelled"
    | "expired"
    | "existing"
    | "duplicate_event"
    | "unchanged"
    | "full"
    | "conflict"
    | "not_found"
    | "invalid";
}>;

type BookingRequest = Readonly<{ bookingId: string; now: number }>;

function hasTemporaryHold(status: DemoBookingStatus): boolean {
  return status === "reserved" || status === "payment_declined";
}

function isValidTime(now: number): boolean {
  return Number.isSafeInteger(now) && now >= 0;
}

export function getBookingStatus(booking: DemoBooking, now: number): DemoBookingStatus {
  return hasTemporaryHold(booking.status) && now >= booking.expiresAt ? "expired" : booking.status;
}

function expireBookings(bookings: readonly DemoBooking[], now: number): readonly DemoBooking[] {
  if (
    !bookings.some(
      (booking) => getBookingStatus(booking, now) === "expired" && hasTemporaryHold(booking.status),
    )
  ) {
    return bookings;
  }
  return bookings.map((booking) =>
    getBookingStatus(booking, now) !== booking.status ? { ...booking, status: "expired" } : booking,
  );
}

export function availableSeats(
  group: DemoCourseGroup,
  bookings: readonly DemoBooking[],
  now: number,
): number {
  if (!Number.isSafeInteger(group.capacity) || group.capacity < 1 || !isValidTime(now)) {
    return 0;
  }
  const occupied = bookings.filter((booking) => {
    if (booking.groupId !== group.id) return false;
    const status = getBookingStatus(booking, now);
    return hasTemporaryHold(status) || status === "confirmed";
  }).length;
  return Math.max(0, group.capacity - occupied);
}

export function reserveSeat(
  group: DemoCourseGroup,
  bookings: readonly DemoBooking[],
  { bookingId, now, holdMs = DEFAULT_DEMO_HOLD_MS }: BookingRequest & { holdMs?: number },
): DemoBookingResult {
  if (
    !isValidTime(now) ||
    !bookingId.trim() ||
    !group.id.trim() ||
    !Number.isSafeInteger(group.capacity) ||
    group.capacity < 0 ||
    !Number.isSafeInteger(holdMs) ||
    holdMs <= 0 ||
    !Number.isSafeInteger(now + holdMs)
  ) {
    return { bookings, booking: undefined, code: "invalid" };
  }

  const current = expireBookings(bookings, now);
  const existing = current.find((booking) => booking.id === bookingId);
  if (existing) {
    return existing.groupId === group.id
      ? { bookings: current, booking: existing, code: "existing" }
      : { bookings: current, booking: undefined, code: "conflict" };
  }
  if (!availableSeats(group, current, now)) {
    return { bookings: current, booking: undefined, code: "full" };
  }

  const booking: DemoBooking = {
    id: bookingId,
    groupId: group.id,
    simulation: true,
    status: "reserved",
    reservedAt: now,
    expiresAt: now + holdMs,
    paymentEvents: [],
    refund: "not_applicable",
  };
  return { bookings: [...current, booking], booking, code: "reserved" };
}

function replaceBooking(
  bookings: readonly DemoBooking[],
  booking: DemoBooking,
  code: DemoBookingResult["code"],
): DemoBookingResult {
  return {
    bookings: bookings.map((current) => (current.id === booking.id ? booking : current)),
    booking,
    code,
  };
}

export function resolvePayment(
  bookings: readonly DemoBooking[],
  {
    bookingId,
    eventId,
    outcome,
    now,
  }: BookingRequest & { eventId: string; outcome: PaymentOutcome },
): DemoBookingResult {
  if (
    !isValidTime(now) ||
    !bookingId.trim() ||
    !eventId.trim() ||
    (outcome !== "approved" && outcome !== "declined")
  ) {
    return { bookings, booking: undefined, code: "invalid" };
  }
  const current = expireBookings(bookings, now);
  const booking = current.find((candidate) => candidate.id === bookingId);
  if (!booking) return { bookings: current, booking, code: "not_found" };
  if (booking.paymentEvents.some((event) => event.id === eventId)) {
    return { bookings: current, booking, code: "duplicate_event" };
  }
  if (booking.status === "expired") return { bookings: current, booking, code: "expired" };
  if (!hasTemporaryHold(booking.status)) return { bookings: current, booking, code: "unchanged" };
  if (now < (booking.paymentEvents.at(-1)?.at ?? booking.reservedAt)) {
    return { bookings: current, booking, code: "invalid" };
  }

  const status = outcome === "approved" ? "confirmed" : "payment_declined";
  return replaceBooking(
    current,
    {
      ...booking,
      status,
      paymentEvents: [...booking.paymentEvents, { id: eventId, outcome, at: now }],
    },
    status,
  );
}

export function cancelBooking(
  bookings: readonly DemoBooking[],
  { bookingId, now }: BookingRequest,
): DemoBookingResult {
  if (!isValidTime(now) || !bookingId.trim()) {
    return { bookings, booking: undefined, code: "invalid" };
  }
  const current = expireBookings(bookings, now);
  const booking = current.find((candidate) => candidate.id === bookingId);
  if (!booking) return { bookings: current, booking, code: "not_found" };
  if (booking.status === "expired") return { bookings: current, booking, code: "expired" };
  if (booking.status === "cancelled") return { bookings: current, booking, code: "unchanged" };
  if (now < (booking.paymentEvents.at(-1)?.at ?? booking.reservedAt)) {
    return { bookings: current, booking, code: "invalid" };
  }
  return replaceBooking(
    current,
    {
      ...booking,
      status: "cancelled",
      refund: booking.status === "confirmed" ? "simulated" : "not_applicable",
    },
    "cancelled",
  );
}
