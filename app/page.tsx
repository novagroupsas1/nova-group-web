import { wpQuery } from "@/lib/wp";

const HOME_QUERY = `...la query de arriba...`;

export default async function HomePage() {
  const data = await wpQuery<any>(HOME_QUERY, { uri: "/" });

  const home = data?.pageBy?.homeContenidoPrincipal;

  // IMPORTANTÍSIMO: proteger nulls para que no reviente el build
  const heroCtaUri = home?.heroCtaUrl?.edges?.[0]?.node?.uri ?? "/contactos/";
  const ctaButtonUri = home?.ctaButtonUrl?.edges?.[0]?.node?.uri ?? "/contactos/";

  return (
    <>
      <h1>{home?.heroTitle}</h1>
      <p>{home?.heroSubtitle}</p>
      <a href={heroCtaUri}>{home?.heroCtaText}</a>

      <section>
        <h2>{home?.tituloCta}</h2>
        <p>{home?.ctaText}</p>
        <a href={ctaButtonUri}>{home?.ctaButtonText}</a>
      </section>
    </>
  );
}
