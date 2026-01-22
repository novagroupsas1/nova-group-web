export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "por-que-automatizar",
    title: "Por qué automatizar procesos en 2026",
    date: "2026-01-20",
    excerpt: "Automatizar no es lujo: es una forma de reducir costos y ganar velocidad operativa.",
    content: [
      "Automatizar elimina tareas repetitivas y reduce errores.",
      "El mejor inicio es mapear procesos y elegir quick wins.",
      "Se puede automatizar con integraciones, RPA o software a medida."
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
