import { createFileRoute } from "@tanstack/react-router";
import { AcademyCatalog } from "@/features/academy/Catalog";

const title = "NEXTELCO Academia | Desarrollo y agentes de IA";
const description =
  "Explora los cursos de NEXTELCO Academia: frontend, backend, Python, Git y GitHub, y agentes de IA para investigación, SEO y campañas.";

export const Route = createFileRoute("/cursos/")({
  component: AcademyCatalog,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
