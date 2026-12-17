export type Course = {
  slug: string;
  title: string;
  summary: string;
  track: "desarrollo" | "agentes";
  level: string;
  outcome: string;
  skills: readonly string[];
  syllabus: readonly [string, string][];
  audience: string;
  previous?: string;
  next?: string;
};

export const courses: readonly Course[] = [
  {
    slug: "frontend",
    title: "Desarrollo web Frontend",
    summary: "Diseña, programa y publica una web que funcione bien en el celular y en escritorio.",
    track: "desarrollo",
    level: "Desde cero",
    outcome: "Una web adaptable a móviles, en línea y con código que puedas explicar.",
    skills: ["HTML", "CSS", "JavaScript"],
    audience: "Personas que quieren crear su primera web. No necesitas experiencia previa.",
    next: "backend",
    syllabus: [
      [
        "Estructura la página",
        "Organiza el contenido, escribe HTML semántico y crea una navegación que se pueda usar con teclado.",
      ],
      [
        "Diseña para móvil y escritorio",
        "Trabaja espaciado, tipografía, cuadrículas y puntos de cambio sin duplicar pantallas.",
      ],
      [
        "Añade interacción",
        "Usa JavaScript para manejar eventos y validar un formulario en la interfaz.",
      ],
      [
        "Publica y revisa",
        "Despliega la página, comprueba enlaces y formularios y revisa la experiencia desde el celular.",
      ],
    ],
  },
  {
    slug: "backend",
    title: "Desarrollo web Backend",
    summary:
      "Conecta una web a una API y una base de datos; aprende a manejar errores y datos válidos.",
    track: "desarrollo",
    level: "Intermedio",
    outcome: "Una API con almacenamiento que recibe datos del formulario de tu web.",
    skills: ["API REST", "SQL", "Validación"],
    audience:
      "Quienes ya conocen JavaScript básico y quieren conectar la interfaz con datos persistentes.",
    previous: "frontend",
    next: "python",
    syllabus: [
      [
        "Del navegador al servidor",
        "Define peticiones y respuestas; aprende a distinguir el trabajo del navegador y del servidor.",
      ],
      ["Modela los datos", "Diseña tablas y practica consultas y cambios básicos en SQL."],
      [
        "Valida y maneja errores",
        "Valida la entrada en el servidor y devuelve estados claros al cliente.",
      ],
      [
        "Conecta y prueba",
        "Une el formulario a la API y cubre el camino normal y los fallos previsibles.",
      ],
    ],
  },
  {
    slug: "python",
    title: "Python para automatizar tareas",
    summary: "Convierte archivos y datos repetitivos en un proceso que puedas volver a ejecutar.",
    track: "desarrollo",
    level: "Inicial",
    outcome: "Un script que consolida archivos de entrada y produce un reporte reproducible.",
    skills: ["Python", "CSV", "Reportes"],
    audience: "Quienes quieren automatizar trabajo repetitivo; no se exige haber cursado Backend.",
    previous: "backend",
    syllabus: [
      [
        "Escribe tu primer programa",
        "Practica funciones, estructuras de datos y separación de tareas.",
      ],
      ["Lee y limpia archivos", "Carga CSV, detecta filas inválidas y normaliza valores."],
      ["Genera el reporte", "Agrupa, resume y exporta resultados con datos de práctica."],
      [
        "Hazlo reutilizable",
        "Añade argumentos, manejo de errores y una guía corta para repetir el proceso.",
      ],
    ],
  },
  {
    slug: "git-github",
    title: "Git y GitHub",
    summary:
      "Trabaja con ramas, revisa cambios en equipo y aprende a recuperar una versión con seguridad.",
    track: "desarrollo",
    level: "Desde cero",
    outcome:
      "Un repositorio con un cambio revisado mediante pull request y un historial entendible.",
    skills: ["Git", "GitHub", "Pull requests"],
    audience:
      "Quienes empiezan a programar o quieren colaborar sin perder sus cambios. Complemento para cualquier etapa de la ruta.",
    syllabus: [
      [
        "Entiende el historial",
        "Distingue el directorio de trabajo, el área de preparación y los commits.",
      ],
      [
        "Trabaja en ramas",
        "Crea una rama, compara cambios y practica una resolución de conflictos.",
      ],
      ["Colabora en GitHub", "Abre un pull request, pide revisión y incorpora observaciones."],
      [
        "Deshaz un cambio",
        "Practica revertir un commit en equipo sin reescribir el trabajo compartido.",
      ],
    ],
  },
  {
    slug: "agentes-ia",
    title: "Agentes de IA en la práctica",
    summary:
      "Usa herramientas y navegador con criterio. Reparte tareas y revisa la evidencia antes de decidir.",
    track: "agentes",
    level: "Sin programar",
    outcome:
      "Un flujo supervisado en el que uno o varios agentes investigan y tú verificas el trabajo.",
    skills: ["Navegador", "Delegación", "Verificación"],
    audience: "Profesionales, emprendedores y equipos que quieren aplicar agentes a tareas reales.",
    syllabus: [
      [
        "Elige la herramienta",
        "Distingue cuándo basta una conversación y cuándo conviene una búsqueda o el navegador.",
      ],
      [
        "Define permisos y límites",
        "Da contexto útil sin exponer datos sensibles y decide qué acciones requieren aprobación.",
      ],
      [
        "Divide y coordina el trabajo",
        "Reparte tareas que se puedan revisar por separado y unifica resultados.",
      ],
      [
        "Verifica y cierra",
        "Contrasta enlaces y capturas, corrige una respuesta equivocada y deja una lista comprobable.",
      ],
    ],
  },
  {
    slug: "investigacion-con-ia",
    title: "Investigación con agentes",
    summary: "Compara proveedores, mercados o competidores con fuentes que puedas comprobar.",
    track: "agentes",
    level: "Taller aplicado",
    outcome: "Un informe comparativo con enlaces, hallazgos y límites de la investigación.",
    skills: ["Fuentes", "Comparación", "Evidencia"],
    audience: "Equipos y profesionales que investigan antes de tomar decisiones.",
    previous: "agentes-ia",
    syllabus: [
      [
        "Diseña la investigación",
        "Formula una pregunta, define los criterios y decide qué fuentes cuentan.",
      ],
      [
        "Investiga y contrasta",
        "Reparte búsquedas y verifica afirmaciones con fuentes independientes.",
      ],
      [
        "Entrega con trazabilidad",
        "Distingue hallazgos de hipótesis y documenta lo que no pudiste comprobar.",
      ],
    ],
  },
  {
    slug: "seo-con-agentes",
    title: "SEO con agentes",
    summary:
      "Revisa una web, detecta oportunidades y prioriza las mejoras que vale la pena probar.",
    track: "agentes",
    level: "Taller aplicado",
    outcome: "Una auditoría de una web con evidencia y un backlog de cambios medibles.",
    skills: ["SEO", "Auditoría", "Medición"],
    audience:
      "Personas que administran una web propia o tienen autorización para revisar la de un cliente.",
    previous: "agentes-ia",
    syllabus: [
      [
        "Revisa la web",
        "Comprueba títulos, enlaces internos, contenido e indexabilidad con herramientas autorizadas.",
      ],
      [
        "Prioriza mejoras",
        "Valida los hallazgos del agente y separa los errores técnicos de las oportunidades.",
      ],
      [
        "Define cómo medir",
        "Registra una línea de base y plantea cambios comprobables sin prometer posiciones.",
      ],
    ],
  },
  {
    slug: "campanas-con-ia",
    title: "Campañas con agentes",
    summary:
      "Transforma una oferta en mensajes, variantes de anuncios y una prueba con métricas claras.",
    track: "agentes",
    level: "Taller aplicado",
    outcome:
      "Dos anuncios en borrador y un plan de prueba con presupuesto y criterios de decisión.",
    skills: ["Campañas", "Anuncios", "Indicadores"],
    audience:
      "Personas de marketing o dueños de negocio que quieren preparar campañas sin delegar su presupuesto.",
    previous: "agentes-ia",
    syllabus: [
      [
        "Construye el brief",
        "Define audiencia, oferta y objetivo a partir de información comprobable.",
      ],
      [
        "Prepara variantes",
        "Usa agentes para proponer borradores y revisa tono, promesas y adecuación a la audiencia.",
      ],
      [
        "Planifica la medición",
        "Elige métricas y criterios de pausa. Publicar o gastar requiere aprobación humana.",
      ],
    ],
  },
];

export const courseBySlug = (slug: string) => courses.find((course) => course.slug === slug);
