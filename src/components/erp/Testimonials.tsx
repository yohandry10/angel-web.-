import { Ic } from "./Icons";
import { DEMO_WA_URL } from "@/lib/erp-contact";
import "./BusinessCasesEditorial.css";

const trace = [
  {
    phase: "Venta",
    documents: [
      {
        icon: Ic.receipt,
        code: "COT-0311",
        name: "Cotización aprobada",
        detail: "Precio especial autorizado por gerencia.",
      },
      { icon: Ic.cart, code: "PV-000482", name: "Pedido", detail: "Crédito del cliente validado." },
    ],
  },
  {
    phase: "Almacén y despacho",
    documents: [
      {
        icon: Ic.boxes,
        code: "RES-000482",
        name: "Stock reservado",
        detail: "120 unidades en Almacén Central.",
      },
      {
        icon: Ic.globe,
        code: "DES-0219",
        name: "Despacho parcial",
        detail: "80 unidades entregadas · 40 pendientes.",
        current: true,
      },
      {
        icon: Ic.fileCheck,
        code: "F001 · T001",
        name: "Factura y guía de remisión",
        detail: "Emitidas por lo despachado.",
      },
    ],
  },
  {
    phase: "Finanzas y contabilidad",
    documents: [
      {
        icon: Ic.bank,
        code: "CxC",
        name: "Cuenta por cobrar",
        detail: "Con vencimiento a 30 días.",
      },
      {
        icon: Ic.calc,
        code: "Asiento",
        name: "Registro contable",
        detail: "Vinculado a la factura.",
      },
    ],
  },
];

const useCases = [
  {
    icon: Ic.cart,
    industry: "Retail y mostrador",
    title: "Cada venta cuadra con caja y almacén.",
    detail:
      "Abre y cierra cada caja, revisa las diferencias por medio de pago y descuenta del stock del local, también cuando vendes a crédito.",
    flow: "Caja → Stock → Finanzas",
  },
  {
    icon: Ic.building,
    industry: "Construcción y proyectos",
    title: "Cada salida de material tiene una obra.",
    detail:
      "Aprueba compras, recibe por partes y entrega materiales con PECOSA. Consulta lo consumido por frente y por centro de costo.",
    flow: "Compras → PECOSA → Centros de costo",
  },
  {
    icon: Ic.users,
    industry: "Empresas con personal",
    title: "La asistencia se refleja en planilla.",
    detail:
      "Lleva horarios, asistencia y vacaciones a la planilla. Emite boletas y prepara los pagos y la información para PLAME y T-Registro.",
    flow: "Asistencia → Planilla → Tesorería",
  },
];

function DemoLink({ className, children }: { className: string; children: string }) {
  return (
    <a className={className} href={DEMO_WA_URL} target="_blank" rel="noopener noreferrer">
      {children}
      <Ic.arrowUpR size={16} />
    </a>
  );
}

export default function Testimonials() {
  return (
    <section
      id="clientes"
      className="erp-business-cases"
      data-screen-label="06 Clientes"
      aria-labelledby="erp-business-cases-title"
    >
      <div className="erp-section-shell">
        <header className="erp-bc-heading" data-reveal>
          <div>
            <p className="erp-bc-kicker">Casos de uso</p>
            <h2 id="erp-business-cases-title">
              Empresas que operan
              <br className="erp-bc-title-break" /> con orden.
            </h2>
          </div>
          <p className="erp-bc-intro">
            El ERP conecta el trabajo de ventas, almacén, finanzas y personal. Mira qué cambia en
            cada operación.
          </p>
        </header>

        <article className="erp-bc-feature" data-reveal aria-labelledby="erp-bc-feature-title">
          <div className="erp-bc-story">
            <p className="erp-bc-kicker">
              <Ic.boxes size={18} />
              Distribución mayorista
            </p>
            <h3 id="erp-bc-feature-title">
              Del pedido al cobro, <span>sin volver a digitar.</span>
            </h3>
            <p className="erp-bc-story-copy">
              Una distribuidora aprueba un precio especial, convierte la cotización en pedido y
              reserva stock. Si despacha por partes, la factura y la guía salen del mismo pedido,
              solo por lo entregado.
            </p>
            <div className="erp-bc-checkpoint">
              <span className="erp-bc-checkpoint-icon">
                <Ic.box size={21} />
              </span>
              <p>
                <strong>Lo que falta sigue a la vista</strong>
                En este ejemplo, las 40 unidades pendientes quedan en el pedido original, sin volver
                a registrarlo.
              </p>
            </div>
            <DemoLink className="erp-bc-inline-link">Verlo con tu operación</DemoLink>
          </div>

          <div className="erp-bc-dossier">
            <header className="erp-bc-dossier-head">
              <div>
                <h4>Recorrido de un pedido</h4>
                <p>Ejemplo con datos de demostración</p>
              </div>
              <span className="erp-bc-doc-badge">7 documentos enlazados</span>
            </header>

            <ol className="erp-bc-trace">
              {trace.map((section) => (
                <li key={section.phase} className="erp-bc-phase">
                  <h5>{section.phase}</h5>
                  <ol>
                    {section.documents.map((doc) => (
                      <li
                        key={doc.code}
                        className={doc.current ? "erp-bc-document is-current" : "erp-bc-document"}
                      >
                        <span className="erp-bc-document-icon">
                          <doc.icon size={16} />
                        </span>
                        <div className="erp-bc-document-body">
                          <span className="erp-bc-document-name">{doc.name}</span>
                          <p>{doc.detail}</p>
                        </div>
                        <code className="erp-bc-code">{doc.code}</code>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </div>
        </article>

        <div className="erp-bc-more" data-reveal>
          <h3>Otros rubros, otros recorridos</h3>
          <div className="erp-bc-industry-grid">
            {useCases.map((item) => (
              <article key={item.industry} className="erp-bc-industry">
                <div className="erp-bc-industry-label">
                  <span>
                    <item.icon size={18} />
                  </span>
                  {item.industry}
                </div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
                <div className="erp-bc-industry-flow">{item.flow}</div>
              </article>
            ))}
          </div>
        </div>

        <footer className="erp-bc-cta" data-reveal>
          <div>
            <h3>¿Cómo se vería en tu empresa?</h3>
            <p>Elige un proceso que quieras revisar y lo recorremos en la demo.</p>
          </div>
          <DemoLink className="erp-bc-cta-link">
            Agenda una demo con un recorrido de tu empresa
          </DemoLink>
        </footer>
      </div>
    </section>
  );
}
