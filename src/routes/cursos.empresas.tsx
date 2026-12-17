import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ClipboardCheck, Search, Users } from "lucide-react";

export const Route = createFileRoute("/cursos/empresas")({
  head: () => ({
    meta: [
      { title: "Cursos para empresas | Academia NEXTELCO" },
      {
        name: "description",
        content: "Formación práctica para equipos en desarrollo web y agentes de IA.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CompanyPage,
});

function CompanyPage() {
  const example = encodeURIComponent(
    "Hola NEXTELCO,\n\nEmpresa:\nTamaño del equipo:\nProceso que queremos mejorar:\n\nGracias.",
  );
  return (
    <main className="academy-shell ac-body" id="contenido-academia">
      <nav className="ac-crumbs" aria-label="Ruta de navegación">
        <Link to="/cursos">
          <ArrowLeft size={15} aria-hidden /> Todos los cursos
        </Link>
        <span>Para empresas</span>
      </nav>
      <div className="ac-detail-grid">
        <div className="ac-detail-main">
          <div className="ac-detail-heading">
            <p className="academy-kicker">
              <Users size={17} aria-hidden /> FORMACIÓN PARA EQUIPOS
            </p>
            <h1>Capacita a tu equipo con un caso real.</h1>
            <p className="ac-lead">
              Elige un reto de trabajo. Diseñamos un taller para que el equipo salga con un
              entregable que pueda revisar y reutilizar.
            </p>
          </div>
          <section className="ac-outcome">
            <div className="ac-outcome-icon">
              <Search size={22} aria-hidden />
            </div>
            <div>
              <h2>Ejemplo: SEO con agentes</h2>
              <p>
                El equipo trabaja sobre una web con autorización, verifica hallazgos y termina con
                una lista priorizada de mejoras y cómo medirlas.
              </p>
            </div>
          </section>
          <section className="ac-content-block">
            <p className="academy-kicker">CÓMO FUNCIONA</p>
            <h2>Del diagnóstico al taller</h2>
            <ol className="ac-syllabus">
              <li>
                <span aria-hidden>01</span>
                <div>
                  <h3>Definimos el problema</h3>
                  <p>
                    Qué quiere mejorar el equipo, qué nivel tiene y con qué datos puede trabajar.
                  </p>
                </div>
              </li>
              <li>
                <span aria-hidden>02</span>
                <div>
                  <h3>Proponemos un taller</h3>
                  <p>
                    Recibes alcance, modalidad, entregable y propuesta económica antes de confirmar.
                  </p>
                </div>
              </li>
              <li>
                <span aria-hidden>03</span>
                <div>
                  <h3>El equipo practica y revisa</h3>
                  <p>
                    Trabajamos con un caso autorizado o anonimizado. No publicamos cambios ni
                    activamos campañas sin aprobación.
                  </p>
                </div>
              </li>
            </ol>
          </section>
        </div>
        <aside className="ac-aside">
          <div className="ac-card">
            <p className="ac-status">
              <ClipboardCheck size={15} aria-hidden /> Por cotización
            </p>
            <h2>Cuéntanos qué quieres resolver</h2>
            <p>
              Incluye el tamaño del equipo, su nivel y un ejemplo del proceso. No adjuntes datos de
              clientes ni credenciales.
            </p>
            <a
              className="academy-button academy-button--primary"
              href={`mailto:operaciones@nextelco.cloud?subject=Capacitaci%C3%B3n%20para%20equipos%20%7C%20NEXTELCO&body=${example}`}
            >
              Consultar por un taller <ArrowUpRight size={17} aria-hidden />
            </a>
            <p className="ac-fine">Abre tu aplicación de correo.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
