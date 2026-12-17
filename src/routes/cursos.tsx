import { Outlet, createFileRoute } from "@tanstack/react-router";
import { AcademyHeader } from "@/features/academy/Catalog";
import { SiteFooter } from "@/components/SiteChrome";
import "@/features/academy/academy.css";
import "@/features/academy/academy-views.css";

export const Route = createFileRoute("/cursos")({ component: AcademyLayout });

function AcademyLayout() {
  return (
    <div className="academy site-theme">
      <a className="ac-skip" href="#contenido-academia">
        Saltar al contenido
      </a>
      <AcademyHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}
