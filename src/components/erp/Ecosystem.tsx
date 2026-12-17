import { useState } from "react";
import { Ic } from "./Icons";
import "./ModulesGrid.css";

const ECOSYSTEM = [
  {
    icon: Ic.cart,
    cat: "Ventas",
    name: "Ventas y gestión comercial",
    points: [
      "Aprueba cotizaciones, registra pedidos y reserva existencias.",
      "Configura precios por cliente, vendedor o marca, crédito y comisiones.",
    ],
  },
  {
    icon: Ic.flash,
    cat: "POS",
    name: "Punto de venta y cajas",
    points: [
      "Abre y cierra caja; registra cobros, tickets, ingresos y egresos.",
      "Controla diferencias y vende sin conexión desde la aplicación de escritorio.",
    ],
  },
  {
    icon: Ic.box,
    cat: "Compras",
    name: "Compras y proveedores",
    points: [
      "Aprueba cotizaciones y órdenes; registra las fechas de entrega.",
      "Gestiona recepciones parciales, facturas y devoluciones al proveedor.",
    ],
  },
  {
    icon: Ic.boxes,
    cat: "Inventario",
    name: "Inventario y almacenes",
    points: [
      "Consulta stock disponible y reservado por almacén y ubicación.",
      "Registra transferencias y ajustes en el kardex físico y valorizado.",
    ],
  },
  {
    icon: Ic.receipt,
    cat: "PECOSA",
    name: "PECOSA",
    points: [
      "Solicita y aprueba salidas de bienes para áreas internas.",
      "Entrega desde el almacén y registra el comprobante en el kardex.",
    ],
  },
  {
    icon: Ic.globe,
    cat: "Logística",
    name: "Logística y despachos",
    points: [
      "Organiza picking, packing, despachos parciales y pedidos pendientes.",
      "Vincula tránsito, entrega e incidencias con pedido y guía de remisión.",
    ],
  },
  {
    icon: Ic.layers,
    cat: "Devoluciones",
    name: "Devoluciones",
    points: [
      "Registra solicitudes, recepciones parciales y notas de crédito.",
      "Gestiona saldos a favor y reembolsos derivados de cada devolución.",
    ],
  },
  {
    icon: Ic.bank,
    cat: "Finanzas",
    name: "Cuentas por cobrar y pagar",
    points: [
      "Controla saldos, vencimientos, cobros, pagos, anticipos y saldos a favor.",
      "Registra retenciones, percepciones y detracciones; controla su depósito y efecto.",
    ],
  },
  {
    icon: Ic.trendUp,
    cat: "Tesorería",
    name: "Bancos y conciliación",
    points: [
      "Opera cajas y bancos; importa extractos y concilia manual o automáticamente.",
      "Consulta el tipo de cambio y proyecta el flujo de caja.",
    ],
  },
  {
    icon: Ic.calc,
    cat: "Contabilidad",
    name: "Contabilidad",
    points: [
      "Configura el plan contable y confirma o revierte asientos de operaciones.",
      "Cierra y reabre períodos según los permisos asignados.",
    ],
  },
  {
    icon: Ic.database,
    cat: "Contabilidad",
    name: "Costos, activos y presupuestos",
    points: [
      "Asigna centros de costo y presupuestos; contabiliza en varias monedas y registra diferencias de cambio.",
      "Calcula depreciación de activos fijos y controla plantillas recurrentes y devengos.",
    ],
  },
  {
    icon: Ic.fileCheck,
    cat: "SUNAT",
    name: "Documentos electrónicos",
    points: [
      "Gestiona facturas, boletas, notas de crédito y débito, y guías electrónicas.",
      "Consulta el estado de cada comprobante y revisa sus errores.",
    ],
  },
  {
    icon: Ic.flag,
    cat: "SIRE · PLE",
    name: "SIRE y libros electrónicos",
    points: [
      "Prepara el SIRE de ventas y compras comparando por período.",
      "Genera libros PLE en los formatos electrónicos implementados.",
    ],
  },
  {
    icon: Ic.users,
    cat: "RRHH",
    name: "RRHH y planillas",
    points: [
      "Gestiona contratos, horarios, asistencia, vacaciones y boletas.",
      "Calcula CTS y liquidaciones; prepara datos para PLAME y T-Registro.",
    ],
  },
  {
    icon: Ic.building,
    cat: "Control",
    name: "Empresas, sucursales y permisos",
    points: [
      "Configura establecimientos con sus almacenes, cajas y series.",
      "Controla accesos por usuario, rol, permiso y establecimiento; audita acciones.",
    ],
  },
  {
    icon: Ic.cpu,
    cat: "Reportes",
    name: "Reportes y exportaciones",
    points: [
      "Consulta tableros comerciales, financieros, contables y operativos.",
      "Revisa balance de comprobación y estados financieros; exporta a Excel/PDF.",
    ],
  },
];

const MODULE_GROUPS = [
  {
    id: "comercial",
    name: "Comercial",
    title: "De la cotización a la venta.",
    items: [0, 1, 2, 6],
  },
  {
    id: "operaciones",
    name: "Operaciones",
    title: "Cada producto, en su lugar.",
    items: [3, 4, 5, 14],
  },
  { id: "finanzas", name: "Finanzas", title: "Las cuentas claras, siempre.", items: [7, 8, 9, 10] },
  {
    id: "administracion",
    name: "Administración",
    title: "Personas, documentos y decisiones.",
    items: [11, 12, 13, 15],
  },
];

export default function Ecosystem() {
  const [active, setActive] = useState(MODULE_GROUPS[0].id);
  return (
    <section id="modulos" className="erp-module-catalog" aria-labelledby="erp-modules-title">
      <div className="erp-section-shell">
        <header className="erp-module-catalog-heading" data-reveal="group">
          <h2 id="erp-modules-title">
            16 módulos. <span>Un solo sistema.</span>
          </h2>
          <p>Explora las cuatro áreas del ERP, de la primera cotización al cierre contable.</p>
        </header>
        <div className="erp-module-catalog-layout" data-reveal="group">
          <div className="erp-module-navigation" role="group" aria-label="Áreas de los módulos">
            {MODULE_GROUPS.map((item) => (
              <button
                type="button"
                key={item.id}
                className="erp-module-category"
                aria-pressed={active === item.id}
                aria-controls={`erp-module-detail-${item.id}`}
                onClick={() => setActive(item.id)}
              >
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.items.length} módulos</small>
                </span>
                <Ic.arrowR aria-hidden="true" />
              </button>
            ))}
          </div>
          {MODULE_GROUPS.map((group) => (
            <div
              className="erp-module-detail"
              key={group.id}
              id={`erp-module-detail-${group.id}`}
              hidden={active !== group.id}
              role="region"
              aria-label={`Módulos de ${group.name.toLowerCase()}`}
            >
              <h3 className="erp-module-catalog-group-title">{group.title}</h3>
              <div className="erp-module-catalog-grid">
                {group.items.map((index) => {
                  const item = ECOSYSTEM[index];
                  const Icon = item.icon;
                  return (
                    <article className="erp-module-catalog-item" key={item.name}>
                      <div className="erp-module-catalog-item-head">
                        <span className="erp-module-catalog-icon">
                          <Icon size={19} aria-hidden="true" />
                        </span>
                        <h4>{item.name}</h4>
                      </div>
                      <ul className="erp-module-catalog-points">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
              <a href="#cta" className="erp-module-catalog-action">
                Solicitar una demo <Ic.arrowR size={17} aria-hidden="true" />
              </a>
            </div>
          ))}
          <p className="erp-module-catalog-country">
            Web y aplicación de escritorio, con configuración por empresa. Alcance descrito para
            Perú; consulta las funciones disponibles para Argentina y Colombia.
          </p>
        </div>
      </div>
    </section>
  );
}
