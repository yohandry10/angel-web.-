import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Clock3, FlaskConical } from "lucide-react";
import { useState } from "react";
import {
  availableSeats,
  cancelBooking,
  getBookingStatus,
  reserveSeat,
  resolvePayment,
  type DemoBooking,
  type PaymentOutcome,
} from "@/features/academy/enrollment-model";

const demo = { id: "frontend-demo", capacity: 1 };
const labels = {
  reserved: "Pago pendiente",
  payment_declined: "Pago rechazado",
  confirmed: "Matrícula confirmada",
  cancelled: "Matrícula cancelada",
  expired: "Reserva vencida",
} as const;

export const Route = createFileRoute("/cursos/revision")({
  head: () => ({
    meta: [
      { title: "Revisión de matrícula | Academia NEXTELCO" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const [clock, setClock] = useState(0);
  const [bookings, setBookings] = useState<readonly DemoBooking[]>([]);
  const [selected, setSelected] = useState<string>();
  const [message, setMessage] = useState("");
  const [panel, setPanel] = useState(false);
  const [groupOpen, setGroupOpen] = useState(true);
  const [capacity, setCapacity] = useState(demo.capacity);
  const [waiting, setWaiting] = useState(0);
  const group = { ...demo, capacity };
  const booking = bookings.find((entry) => entry.id === selected);
  const status = booking ? getBookingStatus(booking, clock) : undefined;
  const free = availableSeats(group, bookings, clock);
  const occupied = bookings.filter((row) =>
    ["reserved", "payment_declined", "confirmed"].includes(getBookingStatus(row, clock)),
  ).length;
  const reserves = free > 0 && groupOpen;
  const manuallySelected =
    status === "reserved" || status === "payment_declined" || status === "confirmed";

  function reserve() {
    if (!groupOpen) return;
    const bookingId = `DEMO-${String(bookings.length + 1).padStart(3, "0")}`;
    const result = reserveSeat(group, bookings, { bookingId, now: clock });
    setBookings(result.bookings);
    if (result.booking) {
      setSelected(result.booking.id);
      setMessage("Reserva de prueba creada. Elige una respuesta de pago para continuar.");
    } else {
      setMessage("No hay cupos en este grupo de prueba.");
    }
  }

  function pay(outcome: PaymentOutcome) {
    if (!booking) return;
    const result = resolvePayment(bookings, {
      bookingId: booking.id,
      eventId: `${booking.id}-${booking.paymentEvents.length + 1}`,
      outcome,
      now: clock,
    });
    setBookings(result.bookings);
    setMessage(
      result.code === "confirmed"
        ? "Pago de prueba aprobado. No se envió correo."
        : result.code === "payment_declined"
          ? "Pago de prueba rechazado. Puedes reintentar si la reserva sigue vigente."
          : "No se pudo aplicar este pago de prueba.",
    );
  }

  function cancel(id: string) {
    const result = cancelBooking(bookings, { bookingId: id, now: clock });
    setBookings(result.bookings);
    setMessage(
      result.booking?.refund === "simulated"
        ? "Matrícula cancelada y reembolso simulado. No se movió dinero."
        : "Reserva de prueba cancelada.",
    );
  }

  function advance() {
    setClock(clock + 11 * 60 * 1000);
    setMessage("Reloj de prueba adelantado 11 minutos. Una reserva pendiente caduca en 10.");
  }

  function reset() {
    setClock(0);
    setBookings([]);
    setSelected(undefined);
    setMessage("Simulación reiniciada.");
    setPanel(false);
    setCapacity(demo.capacity);
    setGroupOpen(true);
    setWaiting(0);
  }

  function download() {
    const csv = [
      "referencia,estado,reembolso",
      ...bookings.map((row) => `${row.id},${getBookingStatus(row, clock)},${row.refund}`),
    ].join("\n");
    const a = document.createElement("a");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.href = url;
    a.download = "matriculas-simuladas.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className="academy-shell ac-body" id="contenido-academia">
      <nav className="ac-crumbs" aria-label="Ruta de navegación">
        <Link to="/cursos">
          <ArrowLeft size={15} aria-hidden /> Todos los cursos
        </Link>
        <span>Entorno de revisión</span>
      </nav>
      <div className="ac-detail-heading ac-review-heading">
        <p className="academy-kicker">
          <FlaskConical size={17} aria-hidden /> SOLO PRUEBAS
        </p>
        <h1>Simulador de matrícula</h1>
        <p className="ac-lead">
          Recorre el flujo con datos ficticios. No se piden datos personales, no hay cobros ni
          correos y el estado se pierde al recargar.
        </p>
      </div>
      <div className="ac-review-controls" aria-label="Vista de revisión">
        <button
          className="ac-review-toggle"
          type="button"
          aria-pressed={!panel}
          onClick={() => setPanel(false)}
        >
          Vista del alumno
        </button>
        <button
          className="ac-review-toggle"
          type="button"
          aria-pressed={panel}
          onClick={() => setPanel(true)}
        >
          Panel de gestión simulado
        </button>
        <button type="button" className="ac-text-button" onClick={reset}>
          Reiniciar simulación
        </button>
      </div>
      <p className="ac-feedback" role="status" aria-live="polite">
        {message || "Grupo de demostración: Desarrollo web Frontend."}
      </p>
      {panel ? (
        <section className="ac-card ac-panel" aria-label="Administración de prueba">
          <div className="ac-panel-head">
            <div>
              <p className="academy-kicker">GRUPO DE DEMOSTRACIÓN</p>
              <h2>Desarrollo web Frontend</h2>
              <p>
                {groupOpen ? "Abierto en la simulación" : "Cerrado en la simulación"} · {free} de{" "}
                {capacity} cupos libres · {waiting} en espera
              </p>
            </div>
            <button
              className="academy-button academy-button--quiet"
              type="button"
              onClick={download}
              disabled={bookings.length === 0}
            >
              Descargar CSV de prueba
            </button>
          </div>
          <div className="ac-button-row">
            <button
              className="academy-button academy-button--quiet"
              type="button"
              onClick={() => setGroupOpen(!groupOpen)}
            >
              {groupOpen ? "Cerrar grupo simulado" : "Abrir grupo simulado"}
            </button>
            <button
              className="academy-button academy-button--quiet"
              type="button"
              onClick={() => setCapacity(capacity + 1)}
              disabled={capacity >= 10}
            >
              Añadir un cupo
            </button>
            <button
              className="academy-button academy-button--quiet"
              type="button"
              onClick={() => setCapacity(capacity - 1)}
              disabled={capacity <= Math.max(1, occupied)}
            >
              Quitar un cupo
            </button>
          </div>
          {bookings.length ? (
            <ul className="ac-booking-list">
              {bookings.map((row) => {
                const rowStatus = getBookingStatus(row, clock);
                return (
                  <li key={row.id}>
                    <div>
                      <strong>{row.id}</strong>
                      <span>
                        {labels[rowStatus]}
                        {row.refund === "simulated" ? " · Reembolso simulado" : ""}
                      </span>
                    </div>
                    {["confirmed", "reserved", "payment_declined"].includes(rowStatus) && (
                      <button
                        type="button"
                        className="ac-text-button"
                        onClick={() => cancel(row.id)}
                      >
                        Cancelar {row.id}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="ac-empty">
              Todavía no hay matrículas simuladas. Crea una desde la vista del alumno.
            </p>
          )}
        </section>
      ) : (
        <div className="ac-review-grid">
          <section className="ac-card">
            <p className="ac-status">
              <Clock3 size={15} aria-hidden /> Grupo de demostración
            </p>
            <h2>Desarrollo web Frontend</h2>
            <p>
              {!groupOpen
                ? "El grupo está cerrado."
                : free
                  ? `${free} ${free === 1 ? "cupo de prueba libre" : "cupos de prueba libres"}.`
                  : "El grupo de prueba está lleno."}{" "}
              Aquí no se cobra.
            </p>
            {reserves && !manuallySelected ? (
              <button
                className="academy-button academy-button--primary"
                type="button"
                onClick={reserve}
              >
                Reservar cupo de prueba
              </button>
            ) : !reserves && !manuallySelected ? (
              <button
                className="academy-button academy-button--quiet"
                type="button"
                onClick={() => {
                  setWaiting(waiting + 1);
                  setMessage("Ejemplo registrado en la lista de espera. No se guardaron datos.");
                }}
                disabled={waiting > 0}
              >
                {waiting ? "En espera (simulado)" : "Probar lista de espera"}
              </button>
            ) : (
              <button
                className="ac-text-button"
                type="button"
                onClick={() => {
                  setSelected(undefined);
                  setMessage("Ya puedes probar como otro alumno.");
                }}
              >
                Probar como otro alumno
              </button>
            )}
          </section>
          <section className="ac-card" aria-label="Estado de la matrícula">
            <p className="academy-kicker">ESTADO DE MATRÍCULA</p>
            <h2>{status ? labels[status] : "Sin reserva seleccionada"}</h2>
            <p>
              {booking
                ? `Referencia: ${booking.id}`
                : "Reserva un cupo de prueba para ver aquí el resultado."}
            </p>
            {(status === "reserved" || status === "payment_declined") && (
              <div className="ac-button-row">
                <button
                  type="button"
                  className="academy-button academy-button--primary"
                  onClick={() => pay("approved")}
                >
                  Simular pago aprobado
                </button>
                <button
                  type="button"
                  className="academy-button academy-button--quiet"
                  onClick={() => pay("declined")}
                >
                  Simular pago rechazado
                </button>
                <button className="ac-text-button" type="button" onClick={advance}>
                  Simular vencimiento
                </button>
              </div>
            )}
            {manuallySelected && booking && (
              <button className="ac-text-button" type="button" onClick={() => cancel(booking.id)}>
                {status === "confirmed" ? "Simular cancelación y reembolso" : "Liberar reserva"}
              </button>
            )}
            {booking?.refund === "simulated" && (
              <p className="ac-fine">Reembolso simulado. No hubo un cargo real.</p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
