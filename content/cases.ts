export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  problem: string;
  solution: string;
  results: string[];
};

export const cases: CaseStudy[] = [
  {
    slug: "automatizacion-operativa",
    title: "Automatización operativa",
    industry: "Servicios",
    problem: "Tareas repetitivas en seguimiento y reportes consumían horas diarias.",
    solution: "Workflow automatizado con integraciones y alertas, reduciendo pasos manuales.",
    results: ["-60% tiempo operativo", "Menos errores", "Respuesta más rápida al cliente"],
  },
  {
    slug: "web-conversion",
    title: "Web enfocada a conversión",
    industry: "B2B",
    problem: "La web cargaba lento y no convertía visitas en contactos.",
    solution: "Landing optimizada, SEO técnico, medición de conversiones y CTA claros.",
    results: ["Mejor performance", "Más contactos", "Mejor claridad de oferta"],
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
