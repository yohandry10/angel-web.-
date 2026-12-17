import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AcademyFooter, AcademyHeader } from "@/features/academy/Catalog";
import "@/features/academy/academy.css";
import "@/features/academy/academy-views.css";

export const Route = createFileRoute("/cursos")({ component: AcademyLayout });

function AcademyLayout() {
  return (
    <div className="academy">
      <a className="ac-skip" href="#contenido-academia">
        Saltar al contenido
      </a>
      <AcademyHeader />
      <Outlet />
      <AcademyFooter />
    </div>
  );
}
