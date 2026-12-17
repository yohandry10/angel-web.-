import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function CourseInterest({ title }: { title: string }) {
  const mailto = `mailto:operaciones@nextelco.cloud?subject=${encodeURIComponent(`Interés en Academia NEXTELCO: ${title}`)}`;
  return (
    <div className="ac-interest">
      <a className="academy-button academy-button--primary" href={mailto}>
        Consultar por este curso <ArrowUpRight size={17} aria-hidden />
      </a>
      <p className="ac-fine">Abre tu aplicación de correo. No reserva un cupo.</p>
      <Link className="ac-text-link" to="/cursos/empresas">
        ¿Buscas capacitación para tu equipo?
      </Link>
    </div>
  );
}
