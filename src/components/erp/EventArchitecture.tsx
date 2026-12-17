import React, { useState } from "react";
import { Ic, type IconProps } from "./Icons";
import "./EventArchitectureEditorial.css";

type IconT = React.ComponentType<IconProps>;

interface Effect {
  icon: IconT;
  name: string;
  headline: string;
  status: string;
}

interface Flow {
  id: string;
  tab: string;
  steps: string[];
  originStep: string;
  trigger: {
    icon: IconT;
    label: string;
    title: string;
    subtitle: string;
    amountLabel: string;
    amount: string;
    code: string;
    note: string;
  };
  top: Effect[];
  bot: Effect[];
}

// Datos de ejemplo. Cada recorrido muestra qué registra el ERP y en qué estado queda cada paso.
const FLOWS: Flow[] = [
  {
    id: "venta",
    tab: "Venta",
    steps: ["Cotización", "Pedido", "Reserva", "Despacho", "Factura", "Cobro"],
    originStep: "Pedido",
    trigger: {
      icon: Ic.cart,
      label: "Pedido aprobado",
      title: "Pedido PV-000482",
      subtitle: "Comercial Norte · COT-0311",
      amountLabel: "Total · crédito 30 días",
      amount: "S/ 4,720.00",
      code: "Lista mayorista",
      note: "Aprobado",
    },
    top: [
      {
        icon: Ic.boxes,
        name: "Inventario",
        headline: "120 u. reservadas en Almacén Central",
        status: "Reservado",
      },
      {
        icon: Ic.globe,
        name: "Logística",
        headline: "Orden de preparación, picking y packing",
        status: "En curso",
      },
      {
        icon: Ic.fileCheck,
        name: "SUNAT · CPE",
        headline: "Factura y guía de remisión al despachar",
        status: "Por emitir",
      },
    ],
    bot: [
      {
        icon: Ic.bank,
        name: "Por cobrar",
        headline: "Saldo con vencimiento a 30 días",
        status: "Al facturar",
      },
      {
        icon: Ic.calc,
        name: "Contabilidad",
        headline: "Asiento vinculado a la factura",
        status: "Al facturar",
      },
      {
        icon: Ic.users,
        name: "Comisiones",
        headline: "Comisión del vendedor por marca",
        status: "Calculada",
      },
    ],
  },
  {
    id: "compra",
    tab: "Compra",
    steps: ["Orden", "Recepción", "Factura del proveedor", "Pago"],
    originStep: "Recepción",
    trigger: {
      icon: Ic.box,
      label: "Recepción registrada",
      title: "Recepción REC-0193",
      subtitle: "Insumos del Sur · OC-0087",
      amountLabel: "Recibido / pedido",
      amount: "80 / 120 u.",
      code: "Almacén Central",
      note: "Parcial",
    },
    top: [
      {
        icon: Ic.boxes,
        name: "Inventario",
        headline: "Entrada al almacén y kardex valorizado",
        status: "Actualizado",
      },
      {
        icon: Ic.receipt,
        name: "Orden de compra",
        headline: "40 u. pendientes de recibir",
        status: "Parcial",
      },
      {
        icon: Ic.clock,
        name: "Historial",
        headline: "Usuario, fecha y documento de origen",
        status: "Registrado",
      },
    ],
    bot: [
      {
        icon: Ic.fileCheck,
        name: "Factura proveedor",
        headline: "Al registrarla nace la cuenta por pagar",
        status: "Siguiente",
      },
      {
        icon: Ic.bank,
        name: "Por pagar",
        headline: "Vencimiento y programación del pago",
        status: "Siguiente",
      },
      {
        icon: Ic.calc,
        name: "Contabilidad",
        headline: "Asiento de la compra, enlazado a la factura",
        status: "Siguiente",
      },
    ],
  },
  {
    id: "devolucion",
    tab: "Devolución",
    steps: ["Solicitud", "Recepción", "Nota de crédito", "Saldo a favor o reembolso"],
    originStep: "Recepción",
    trigger: {
      icon: Ic.layers,
      label: "Devolución recibida",
      title: "RMA-0057",
      subtitle: "Comercial Norte · F001-4123",
      amountLabel: "Recibido / solicitado",
      amount: "3 / 5 u.",
      code: "Motivo: producto dañado",
      note: "Parcial",
    },
    top: [
      {
        icon: Ic.boxes,
        name: "Inventario",
        headline: "Reingreso de 3 u. al almacén",
        status: "Actualizado",
      },
      {
        icon: Ic.receipt,
        name: "Devolución",
        headline: "2 u. pendientes de recibir",
        status: "Parcial",
      },
      {
        icon: Ic.fileCheck,
        name: "SUNAT · CPE",
        headline: "Nota de crédito electrónica",
        status: "Por emitir",
      },
    ],
    bot: [
      {
        icon: Ic.bank,
        name: "Saldo a favor",
        headline: "Crédito disponible para el cliente",
        status: "Al emitir NC",
      },
      {
        icon: Ic.trendUp,
        name: "Tesorería",
        headline: "Aplicación a otra factura o reembolso",
        status: "A elegir",
      },
      {
        icon: Ic.calc,
        name: "Contabilidad",
        headline: "Asiento vinculado a la nota de crédito",
        status: "Al emitir NC",
      },
    ],
  },
  {
    id: "planilla",
    tab: "Planilla",
    steps: ["Asistencia y conceptos", "Planilla", "Boleta", "Pago"],
    originStep: "Planilla",
    trigger: {
      icon: Ic.users,
      label: "Planilla aprobada",
      title: "Planilla octubre 2026",
      subtitle: "24 colaboradores · Sede Lima",
      amountLabel: "Neto a pagar",
      amount: "S/ 68,400.00",
      code: "PLA-2026-10",
      note: "Aprobada",
    },
    top: [
      {
        icon: Ic.clock,
        name: "Asistencia",
        headline: "Horas, tardanzas y vacaciones del mes",
        status: "Consolidado",
      },
      {
        icon: Ic.receipt,
        name: "Boletas",
        headline: "Boleta de pago por colaborador",
        status: "Generadas",
      },
      {
        icon: Ic.shield,
        name: "Beneficios",
        headline: "CTS y liquidaciones calculadas",
        status: "Calculado",
      },
    ],
    bot: [
      {
        icon: Ic.bank,
        name: "Tesorería",
        headline: "Pagos al personal programados",
        status: "Programado",
      },
      {
        icon: Ic.calc,
        name: "Contabilidad",
        headline: "Asiento de planilla generado",
        status: "Generado",
      },
      {
        icon: Ic.layers,
        name: "PLAME · T-Registro",
        headline: "Información preparada para declarar",
        status: "Por revisar",
      },
    ],
  },
];

const positive = new Set([
  "Reservado",
  "Calculada",
  "Actualizado",
  "Registrado",
  "Consolidado",
  "Generadas",
  "Calculado",
  "Programado",
  "Generado",
]);
const inProgress = new Set(["En curso", "Parcial"]);

function EffectGroup({ title, effects }: { title: string; effects: Effect[] }) {
  return (
    <section className="erp-operation__effects">
      <h4>{title}</h4>
      <ul>
        {effects.map(({ name, headline, status, icon: Icon }) => (
          <li className="erp-operation__effect" key={name}>
            <span className="erp-operation__effect-icon">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <strong>{name}</strong>
              <p>{headline}</p>
            </div>
            <span
              className="erp-operation__status"
              data-tone={
                positive.has(status) ? "done" : inProgress.has(status) ? "live" : "pending"
              }
            >
              {status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OperationDocument({ flow }: { flow: Flow }) {
  const TriggerIcon = flow.trigger.icon;
  return (
    <div className="erp-operation__source">
      <div className="erp-operation__region-label">
        <span className="erp-operation__index" aria-hidden="true">
          01
        </span>
        Documento de origen
      </div>
      <article className="erp-operation__document" aria-label="Documento de ejemplo">
        <header className="erp-operation__document-bar">
          <span className="erp-operation__document-icon">
            <TriggerIcon size={23} aria-hidden="true" />
          </span>
          <span className="erp-operation__demo">Ejemplo</span>
        </header>
        <div className="erp-operation__document-main">
          <p className="erp-operation__document-event">{flow.trigger.label}</p>
          <h3>{flow.trigger.title}</h3>
          <p className="erp-operation__document-context">{flow.trigger.subtitle}</p>
        </div>
        <dl className="erp-operation__document-total">
          <dt>{flow.trigger.amountLabel}</dt>
          <dd>{flow.trigger.amount}</dd>
        </dl>
        <footer className="erp-operation__document-foot">
          <span>{flow.trigger.code}</span>
          <span className="erp-operation__document-state">{flow.trigger.note}</span>
        </footer>
      </article>
    </div>
  );
}

export default function EventArchitecture() {
  const [active, setActive] = useState(FLOWS[0].id);
  const flow = FLOWS.find((item) => item.id === active) ?? FLOWS[0];
  return (
    <section id="arquitectura" className="erp-operation" aria-labelledby="erp-operation-title">
      <div className="erp-operation__shell">
        <div className="erp-operation__intro" data-reveal="group">
          <div>
            <p className="erp-operation__kicker">El ERP en acción</p>
            <h2 id="erp-operation-title">
              Una operación.
              <br />
              <span>Todo conectado.</span>
            </h2>
          </div>
          <p className="erp-operation__lead">
            Un pedido reserva el stock, activa el despacho y conecta facturación, cobranza y
            contabilidad. Cada paso conserva su origen, sus permisos y su historial.
          </p>
        </div>

        <div className="erp-operation__controls">
          <span aria-hidden="true">Explora un recorrido</span>
          <div
            className="erp-operation__tabs"
            role="tablist"
            aria-label="Explorar recorridos de la operación"
          >
            {FLOWS.map((item, index) => (
              <button
                type="button"
                key={item.id}
                id={`erp-flow-tab-${item.id}`}
                role="tab"
                aria-selected={active === item.id}
                aria-controls="erp-flow-panel"
                tabIndex={active === item.id ? 0 : -1}
                onClick={() => setActive(item.id)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === "ArrowRight") next = (index + 1) % FLOWS.length;
                  else if (event.key === "ArrowLeft")
                    next = (index - 1 + FLOWS.length) % FLOWS.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = FLOWS.length - 1;
                  else return;
                  event.preventDefault();
                  setActive(FLOWS[next].id);
                  event.currentTarget.parentElement
                    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                    [next]?.focus();
                }}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        <div
          id="erp-flow-panel"
          role="tabpanel"
          aria-labelledby={`erp-flow-tab-${flow.id}`}
          className="erp-operation__panel"
          tabIndex={0}
        >
          <OperationDocument flow={flow} />
          <div className="erp-operation__path">
            <div className="erp-operation__region-label">
              <span className="erp-operation__index" aria-hidden="true">
                02
              </span>
              Recorrido de {flow.tab.toLowerCase()}
            </div>
            <ol
              className="erp-operation__timeline"
              aria-label={`Etapas de ${flow.tab.toLowerCase()}`}
              data-steps={flow.steps.length}
            >
              {flow.steps.map((step, index) => (
                <li key={step} data-origin={step === flow.originStep}>
                  <span className="erp-operation__timeline-stop" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                  {step === flow.originStep && <small>Origen</small>}
                </li>
              ))}
            </ol>
            <div className="erp-operation__region-label erp-operation__region-label--effects">
              <span className="erp-operation__index" aria-hidden="true">
                03
              </span>
              Qué queda conectado
            </div>
            <div className="erp-operation__results">
              <EffectGroup title="Operación y seguimiento" effects={flow.top} />
              <EffectGroup title="Otras áreas vinculadas" effects={flow.bot} />
            </div>
          </div>
        </div>

        <div className="erp-operation__foot">
          <ul className="erp-operation__trust" aria-label="En todos los recorridos">
            <li>
              <Ic.layers size={16} aria-hidden="true" /> Trazabilidad hasta el origen
            </li>
            <li>
              <Ic.shield size={16} aria-hidden="true" /> Permisos en cada paso
            </li>
            <li>
              <Ic.clock size={16} aria-hidden="true" /> Historial de acciones
            </li>
          </ul>
          <p className="erp-operation__disclaimer">
            Recorridos ilustrativos con datos de ejemplo. El envío de comprobantes a SUNAT u OSE
            depende de la configuración fiscal de cada empresa y de la respuesta de esos servicios.
          </p>
        </div>
      </div>
    </section>
  );
}
