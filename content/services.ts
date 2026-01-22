export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "fabricacion-de-software",
    title: "Fabricación de software",
    summary: "Construcción end-to-end: diseño, desarrollo, QA y despliegue.",
    description:
      "Creamos software listo para producción: arquitectura, UX/UI, backend, frontend, pruebas, despliegue y soporte.",
    bullets: ["Arquitectura + roadmap", "MVP / Producto completo", "QA + Deploy + Soporte"],
  },
  {
    slug: "desarrollo-de-software",
    title: "Desarrollo de software",
    summary: "Features, integraciones y mantenimiento evolutivo.",
    description:
      "Evolucionamos productos existentes: mejoras, módulos nuevos, performance, integraciones y deuda técnica.",
    bullets: ["APIs + integraciones", "Dashboards", "Optimización + refactor"],
  },
  {
    slug: "paginas-web",
    title: "Páginas web",
    summary: "Sitios modernos, rápidos y enfocados en conversión.",
    description:
      "Landing pages y webs corporativas con SEO técnico, performance, analítica y estructura para vender.",
    bullets: ["SEO técnico", "Performance", "Diseño orientado a conversión"],
  },
  {
    slug: "transformacion-digital",
    title: "Transformación digital",
    summary: "Digitalizamos procesos y mejoramos eficiencia operativa.",
    description:
      "Mapeamos procesos, definimos mejoras y construimos herramientas que reducen tiempos, costos y errores.",
    bullets: ["Levantamiento de procesos", "Digitalización", "Métricas + mejora continua"],
  },
  {
    slug: "diseno-ux-ui",
    title: "Diseño UX/UI",
    summary: "Interfaces claras, consistentes y usables.",
    description:
      "Diseñamos flujos, prototipos y sistemas de diseño para productos digitales con foco en resultados.",
    bullets: ["Wireframes + prototipos", "Design system", "Pruebas de usabilidad"],
  },
  {
    slug: "creacion-de-aplicaciones",
    title: "Creación de aplicaciones",
    summary: "Aplicaciones web/móviles listas para producción.",
    description:
      "Desarrollo de apps con buenas prácticas, seguridad, rendimiento e integraciones.",
    bullets: ["Web apps / mobile", "Integraciones", "Publicación + soporte"],
  },
  {
    slug: "automatizacion",
    title: "Automatización",
    summary: "Automatizamos tareas repetitivas para ganar velocidad.",
    description:
      "Integramos herramientas y automatizamos flujos para aumentar productividad y reducir errores.",
    bullets: ["Integración de herramientas", "Workflows", "Reducción de errores"],
  },
  {
    slug: "inteligencia-artificial",
    title: "Inteligencia artificial",
    summary: "IA aplicada: asistentes, extracción y automatización inteligente.",
    description:
      "Implementamos IA para chatbots, extracción de información, clasificación y flujos inteligentes.",
    bullets: ["Asistentes y chatbots", "Pipelines de IA", "IA aplicada a procesos"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
