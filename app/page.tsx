import { wpQuery } from "@/lib/wp";

const HOME_QUERY = /* GraphQL */ `
  query HomePage {
    pageBy(uri: "/") {
      title
      homeContenidoPrincipal {
        heroTitle
        heroSubtitle
        heroCtaText
        heroCtaUrl
        servicesTitle
        servicesDescription
        ctaTitle
        ctaText
      }
    }
  }
`;

type HomeData = {
  pageBy: {
    title: string;
    homeContenidoPrincipal: {
      heroTitle: string | null;
      heroSubtitle: string | null;
      heroCtaText: string | null;
      heroCtaUrl: string | null;
      servicesTitle: string | null;
      servicesDescription: string | null;
      ctaTitle: string | null;
      ctaText: string | null;
    };
  } | null;
};

export default async function HomePage() {
  const data = await wpQuery<HomeData>(HOME_QUERY);

  const page = data.pageBy;
  const c = page?.homeContenidoPrincipal;

  if (!page || !c) {
    return (
      <main style={{ padding: 40 }}>
        <h1>Home no encontrada en WordPress</h1>
        <p>Revisa que exista la página con uri "/" y que ACF esté asignado.</p>
      </main>
    );
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>{c.heroTitle}</h1>
      <p>{c.heroSubtitle}</p>

      {c.heroCtaUrl && c.heroCtaText && (
        <a href={c.heroCtaUrl}>{c.heroCtaText}</a>
      )}

      <hr />

      <h2>{c.servicesTitle}</h2>
      <p>{c.servicesDescription}</p>

      <hr />

      <h2>{c.ctaTitle}</h2>
      <p>{c.ctaText}</p>
    </main>
  );
}
