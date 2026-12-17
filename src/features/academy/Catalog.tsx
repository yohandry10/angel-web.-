import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Binary,
  Bot,
  Braces,
  Building2,
  ChevronRight,
  CircleCheck,
  CodeXml,
  Database,
  GitBranch,
  Globe2,
  Menu,
  Radar,
  Search,
  Send,
  ScanSearch,
  X,
} from "lucide-react";
import { courses } from "./catalog";
import { BrandLogo } from "@/components/BrandLogo";

type Course = (typeof courses)[number];
type Track = Course["track"];

const orderedSlugs = [
  "frontend",
  "backend",
  "python",
  "git-github",
  "agentes-ia",
  "investigacion-con-ia",
  "seo-con-agentes",
  "campanas-con-ia",
];

const icons: Record<string, typeof CodeXml> = {
  frontend: CodeXml,
  backend: Database,
  python: Braces,
  "git-github": GitBranch,
  "agentes-ia": Bot,
  "investigacion-con-ia": ScanSearch,
  "seo-con-agentes": Radar,
  "campanas-con-ia": Send,
};

const tracks = [
  {
    id: "desarrollo" as const,
    index: "01",
    title: "Desarrollo",
    description:
      "Construye interfaces, servicios y herramientas. Aprende a manejar versiones de tu código.",
  },
  {
    id: "agentes" as const,
    index: "02",
    title: "Agentes de IA",
    description:
      "Diseña agentes que navegan, investigan y ayudan a preparar auditorías SEO y campañas.",
  },
];

export function AcademyHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="academy-nav"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector<HTMLButtonElement>(".academy-nav-toggle")?.focus();
        }
      }}
    >
      <div className="academy-shell academy-nav__inner">
        <div className="academy-brand">
          <a className="academy-brand-logo" href="/" aria-label="NEXTELCO: inicio">
            <BrandLogo />
          </a>
          <a className="academy-brand-section" href="/cursos" aria-label="Inicio de la Academia">
            Academia
          </a>
        </div>
        <button
          type="button"
          className="academy-nav-toggle"
          aria-label={open ? "Cerrar menú de Academia" : "Abrir menú de Academia"}
          aria-expanded={open}
          aria-controls="navegacion-academia"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
        </button>
        <nav
          className="academy-nav__links"
          aria-label="Academia"
          id="navegacion-academia"
          data-open={open}
        >
          <a href="/cursos#catalogo" onClick={() => setOpen(false)}>
            Cursos
          </a>
          <a href="/cursos/empresas" onClick={() => setOpen(false)}>
            Para empresas <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function PracticeDiagram() {
  return (
    <figure
      className="academy-lab"
      aria-label="Ejemplo de práctica: navegar, contrastar fuentes y preparar un resultado para revisar."
    >
      <div className="academy-lab__body" aria-hidden="true">
        <div className="academy-lab__bar">
          <span>
            <span className="academy-lab__live" /> EJERCICIO GUIADO
          </span>
          <span>FLUJO 01</span>
        </div>
        <div className="academy-lab__workspace">
          <div className="academy-lab__prompt">
            <span className="academy-lab__prompt-icon">
              <Bot size={20} strokeWidth={1.6} />
            </span>
            <div>
              <small>OBJETIVO</small>
              <strong>Investigar con un agente</strong>
            </div>
          </div>
          <div className="academy-lab__steps">
            <div>
              <Globe2 size={19} />
              <small>01</small>
              <strong>Navegar</strong>
            </div>
            <ChevronRight className="academy-lab__connector" size={15} />
            <div>
              <Search size={19} />
              <small>02</small>
              <strong>Contrastar</strong>
            </div>
            <ChevronRight className="academy-lab__connector" size={15} />
            <div>
              <CircleCheck size={19} />
              <small>03</small>
              <strong>Entregar</strong>
            </div>
          </div>
          <div className="academy-lab__result">
            <span>
              <Binary size={16} /> Resultado documentado
            </span>
            <span>REVISIÓN HUMANA</span>
          </div>
        </div>
      </div>
      <figcaption>Una práctica, de la pregunta al resultado.</figcaption>
    </figure>
  );
}

function CourseCard({ course }: { course: Course }) {
  const Icon = icons[course.slug] ?? CodeXml;
  return (
    <article className="academy-course" data-track={course.track}>
      <a className="academy-course__inner" href={`/cursos/${course.slug}`}>
        <div className="academy-course__top">
          <span className="academy-course__icon">
            <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="academy-course__level">{course.level}</span>
        </div>
        <h3>{course.title}</h3>
        <p className="academy-course__summary">{course.summary}</p>
        <div className="academy-course__outcome">
          <span>Qué podrás hacer</span>
          <p>{course.outcome}</p>
        </div>
        <ul className="academy-course__skills" aria-label="Habilidades">
          {course.skills.slice(0, 3).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className="academy-course__link">
          Ver curso <ArrowUpRight size={19} aria-hidden="true" />
        </div>
      </a>
    </article>
  );
}

export function AcademyCatalog() {
  const [filter, setFilter] = useState<"todos" | Track>("todos");
  const catalog = orderedSlugs.flatMap((slug) => {
    const course = courses.find((item) => item.slug === slug);
    return course ? [course] : [];
  });

  return (
    <main id="contenido-academia">
      <section className="academy-hero" aria-labelledby="academy-hero-title">
        <div className="academy-shell academy-hero__grid">
          <div className="academy-hero__content">
            <p className="academy-kicker">Formación práctica en tecnología</p>
            <h1 id="academy-hero-title">
              De aprender a <em>construir.</em>
            </h1>
            <p className="academy-hero__intro">
              Aprende desarrollo de software y crea agentes de IA que navegan, investigan y
              automatizan partes de tu trabajo.
            </p>
            <div className="academy-hero__actions">
              <a className="academy-button academy-button--primary" href="#catalogo">
                Explorar cursos <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a className="academy-button academy-button--quiet" href="/cursos/empresas">
                Formación para equipos <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <PracticeDiagram />
        </div>
      </section>
      <div className="academy-strip" aria-label="Áreas de práctica">
        <div className="academy-shell">
          <span>
            <CodeXml size={18} aria-hidden="true" /> Desarrollo de software
          </span>
          <span>
            <GitBranch size={18} aria-hidden="true" /> Versionado con Git y GitHub
          </span>
          <span>
            <Bot size={18} aria-hidden="true" /> Agentes con navegador
          </span>
        </div>
      </div>
      <section
        className="academy-catalog academy-shell"
        id="catalogo"
        aria-labelledby="academy-catalog-title"
      >
        <div className="academy-catalog__heading">
          <div>
            <p className="academy-kicker">Catálogo de cursos</p>
            <h2 id="academy-catalog-title">Elige qué quieres aprender</h2>
            <p>
              Empieza por la habilidad que necesitas y descubre qué podrás hacer al terminar el
              curso.
            </p>
          </div>
          <div className="academy-filters" role="group" aria-label="Filtrar cursos por ruta">
            <button
              type="button"
              aria-pressed={filter === "todos"}
              onClick={() => setFilter("todos")}
            >
              Todos
            </button>
            {tracks.map((track) => (
              <button
                type="button"
                aria-pressed={filter === track.id}
                onClick={() => setFilter(track.id)}
                key={track.id}
              >
                {track.title}
              </button>
            ))}
          </div>
        </div>
        <p className="academy-sr-only" aria-live="polite">
          {catalog.filter((course) => filter === "todos" || course.track === filter).length} cursos
          visibles
        </p>
        {tracks
          .filter((track) => filter === "todos" || filter === track.id)
          .map((track) => (
            <section
              className="academy-track"
              data-track={track.id}
              key={track.id}
              aria-labelledby={`academy-track-${track.id}`}
            >
              <div className="academy-track__heading">
                <span aria-hidden="true">{track.index}</span>
                <div>
                  <h2 id={`academy-track-${track.id}`}>{track.title}</h2>
                  <p>{track.description}</p>
                </div>
              </div>
              <div className="academy-track__grid">
                {catalog
                  .filter((course) => course.track === track.id)
                  .map((course) => (
                    <CourseCard course={course} key={course.slug} />
                  ))}
              </div>
            </section>
          ))}
      </section>
      <section
        className="academy-shell academy-enterprise"
        aria-labelledby="academy-enterprise-title"
      >
        <div className="academy-enterprise__panel">
          <Building2 size={30} strokeWidth={1.55} aria-hidden="true" />
          <div>
            <p className="academy-kicker">NEXTELCO para empresas</p>
            <h2 id="academy-enterprise-title">Forma a tu equipo</h2>
            <p>
              Explora qué puede aprender tu equipo según los proyectos que quiere sacar adelante.
            </p>
          </div>
          <a className="academy-button academy-button--quiet" href="/cursos/empresas">
            Ver formación para empresas <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
