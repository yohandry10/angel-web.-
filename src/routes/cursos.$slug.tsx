import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleDot } from "lucide-react";
import { courseBySlug } from "@/features/academy/catalog";
import { CourseInterest } from "@/features/academy/CourseInterest";

export const Route = createFileRoute("/cursos/$slug")({
  loader: ({ params }) => {
    const course = courseBySlug(params.slug);
    if (!course) throw notFound();
    return course;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | Academia NEXTELCO`
          : "Cursos | Academia NEXTELCO",
      },
      { name: "description", content: loaderData?.summary ?? "Cursos prácticos de tecnología." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: CoursePage,
});

function CoursePage() {
  const course = Route.useLoaderData();
  const next = course.next ? courseBySlug(course.next) : undefined;
  return (
    <main className="ac-body academy-shell" id="contenido-academia">
      <nav className="ac-crumbs" aria-label="Ruta de navegación">
        <Link to="/cursos">
          <ArrowLeft size={15} aria-hidden /> Todos los cursos
        </Link>
        <span>{course.track === "desarrollo" ? "Desarrollo" : "Agentes e IA"}</span>
      </nav>
      <div className="ac-detail-grid">
        <div className="ac-detail-main">
          <div className="ac-detail-heading">
            <p className="academy-kicker">
              <BookOpen size={16} aria-hidden /> CURSO · {course.level}
            </p>
            <h1>{course.title}</h1>
            <p className="ac-lead">{course.summary}</p>
            <ul className="ac-chips" aria-label="Temas">
              {course.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <section className="ac-outcome" aria-labelledby="proyecto">
            <div className="ac-outcome-icon">
              <Check size={22} aria-hidden />
            </div>
            <div>
              <h2 id="proyecto">Tu proyecto final</h2>
              <p>{course.outcome}</p>
            </div>
          </section>
          <section className="ac-content-block" aria-labelledby="temario">
            <p className="academy-kicker">PLAN DE APRENDIZAJE</p>
            <h2 id="temario">Qué vas a aprender</h2>
            <ol className="ac-syllabus">
              {course.syllabus.map(([title, desc], index) => (
                <li key={title}>
                  <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section className="ac-content-block" aria-labelledby="audiencia">
            <h2 id="audiencia">¿Para quién es?</h2>
            <p>{course.audience}</p>
          </section>
          {next && (
            <Link className="ac-next" to="/cursos/$slug" params={{ slug: next.slug }}>
              <div>
                <span className="academy-kicker">SIGUIENTE CURSO</span>
                <strong>{next.title}</strong>
              </div>
              <ArrowRight size={22} aria-hidden />
            </Link>
          )}
        </div>
        <aside className="ac-aside" aria-label="Información de inscripción">
          <div className="ac-card">
            <p className="ac-status">
              <CircleDot size={15} aria-hidden /> Próximo grupo por anunciar
            </p>
            <h2>Próximas inscripciones</h2>
            <p>
              No hay un grupo abierto. La fecha, el precio y el docente se comunicarán antes de
              aceptar matrículas.
            </p>
            <CourseInterest title={course.title} />
          </div>
        </aside>
      </div>
    </main>
  );
}
