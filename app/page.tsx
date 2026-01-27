// app/page.tsx
import { wpQuery } from "@/lib/wp";

type HomeData = {
  pageBy: {
    title?: string | null;
    homeContenidoPrincipal?: {
      // HERO
      heroTitle?: string | null;
      heroSubtitle?: string | null;
      heroCtaText?: string | null;

      // En tu WPGraphQL sale como conexión (ACF Content Node Connection)
      heroCtaUrl?: {
        edges?: Array<{
          node?: { uri?: string | null } | null;
        }> | null;
      } | null;

      // Imagen ACF (en tu schema aparece heroImage)
      heroImage?: {
        node?: {
          sourceUrl?: string | null;
          altText?: string | null;
        } | null;
      } | null;

      // SERVICIO 1 (tus campos reales)
      tituloServicio1?: string | null;
      textoServicio1?: string | null;
      imagenIconoServicio1?: {
        node?: {
          sourceUrl?: string | null;
          altText?: string | null;
        } | null;
      } | null;

      // SERVICIO 2 (tu schema usa service2Title/service2Text/service2Image)
      service2Title?: string | null;
      service2Text?: string | null;
      service2Image?: {
        node?: {
          sourceUrl?: string | null;
          altText?: string | null;
        } | null;
      } | null;

      // SERVICIO 3 (tu schema mezcla tituloServicio3 + service3Text/service3Image)
      tituloServicio3?: string | null;
      service3Text?: string | null;
      service3Image?: {
        node?: {
          sourceUrl?: string | null;
          altText?: string | null;
        } | null;
      } | null;

      // CTA (tus campos reales)
      tituloCta?: string | null;
      ctaText?: string | null;
      ctaButtonText?: string | null;

      // Conexión (ACF Content Node Connection)
      ctaButtonUrl?: {
        edges?: Array<{
          node?: { uri?: string | null } | null;
        }> | null;
      } | null;
    } | null;
  } | null;
};

const HOME_QUERY = /* GraphQL */ `
  query HomeByUri($uri: String!) {
    pageBy(uri: $uri) {
      title
      homeContenidoPrincipal {
        # HERO
        heroTitle
        heroSubtitle
        heroCtaText
        heroCtaUrl {
          edges {
            node {
              uri
            }
          }
        }
        heroImage {
          node {
            sourceUrl
            altText
          }
        }

        # Servicio 1 (schema real)
        tituloServicio1
        textoServicio1
        imagenIconoServicio1 {
          node {
            sourceUrl
            altText
          }
        }

        # Servicio 2 (schema real)
        service2Title
        service2Text
        service2Image {
          node {
            sourceUrl
            altText
          }
        }

        # Servicio 3 (schema real)
        tituloServicio3
        service3Text
        service3Image {
          node {
            sourceUrl
            altText
          }
        }

        # CTA (schema real)
        tituloCta
        ctaText
        ctaButtonText
        ctaButtonUrl {
          edges {
            node {
              uri
            }
          }
        }
      }
    }
  }
`;

export default async function HomePage() {
  // IMPORTANTE: en WP tu Home está en "/"
  const data = await wpQuery<HomeData>(HOME_QUERY, { uri: "/" });

  const home = data?.pageBy?.homeContenidoPrincipal;

  // fallbacks anti-crash
  const heroTitle = home?.heroTitle ?? "Nova Group";
  const heroSubtitle = home?.heroSubtitle ?? "";
  const heroCtaText = home?.heroCtaText ?? "Contáctanos";

  const heroCtaUri =
    home?.heroCtaUrl?.edges?.[0]?.node?.uri ?? "/contactos/";

  const heroImg = home?.heroImage?.node?.sourceUrl ?? null;
  const heroImgAlt = home?.heroImage?.node?.altText ?? "Hero";

  const ctaTitle = home?.tituloCta ?? "¿Listo para arrancar?";
  const ctaText = home?.ctaText ?? "Agenda una llamada o escríbenos.";
  const ctaButtonText = home?.ctaButtonText ?? "Contáctanos";
  const ctaButtonUri =
    home?.ctaButtonUrl?.edges?.[0]?.node?.uri ?? "/contactos/";

  const s1Title = home?.tituloServicio1 ?? "";
  const s1Text = home?.textoServicio1 ?? "";
  const s1Img = home?.imagenIconoServicio1?.node?.sourceUrl ?? null;

  const s2Title = home?.service2Title ?? "";
  const s2Text = home?.service2Text ?? "";
  const s2Img = home?.service2Image?.node?.sourceUrl ?? null;

  const s3Title = home?.tituloServicio3 ?? "";
  const s3Text = home?.service3Text ?? "";
  const s3Img = home?.service3Image?.node?.sourceUrl ?? null;

  return (
    <main style={{ padding: 24, maxWidth: 980, margin: "0 auto" }}>
      {/* HERO */}
      <section style={{ padding: "32px 0" }}>
        <h1 style={{ fontSize: 40, margin: 0 }}>{heroTitle}</h1>
        {heroSubtitle ? (
          <p style={{ fontSize: 18, opacity: 0.85 }}>{heroSubtitle}</p>
        ) : null}

        {heroImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroImg}
            alt={heroImgAlt}
            style={{ width: "100%", borderRadius: 16, marginTop: 16 }}
          />
        ) : null}

        <div style={{ marginTop: 16 }}>
          <a
            href={heroCtaUri}
            style={{
              display: "inline-block",
              padding: "12px 16px",
              borderRadius: 10,
              border: "1px solid rgba(0,0,0,.15)",
              textDecoration: "none",
            }}
          >
            {heroCtaText}
          </a>
        </div>
      </section>

      {/* SERVICIOS */}
      <section style={{ padding: "24px 0" }}>
        <h2 style={{ fontSize: 28, marginBottom: 12 }}>Servicios</h2>

        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          <ServiceCard title={s1Title} text={s1Text} img={s1Img} />
          <ServiceCard title={s2Title} text={s2Text} img={s2Img} />
          <ServiceCard title={s3Title} text={s3Text} img={s3Img} />
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          marginTop: 24,
          padding: 24,
          borderRadius: 16,
          border: "1px solid rgba(0,0,0,.15)",
        }}
      >
        <h2 style={{ marginTop: 0 }}>{ctaTitle}</h2>
        <p style={{ opacity: 0.85 }}>{ctaText}</p>
        <a
          href={ctaButtonUri}
          style={{
            display: "inline-block",
            padding: "12px 16px",
            borderRadius: 10,
            border: "1px solid rgba(0,0,0,.15)",
            textDecoration: "none",
          }}
        >
          {ctaButtonText}
        </a>
      </section>
    </main>
  );
}

function ServiceCard({
  title,
  text,
  img,
}: {
  title: string;
  text: string;
  img: string | null;
}) {
  if (!title && !text && !img) return null;

  return (
    <article
      style={{
        padding: 16,
        borderRadius: 14,
        border: "1px solid rgba(0,0,0,.12)",
      }}
    >
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img}
          alt={title || "Servicio"}
          style={{ width: 48, height: 48, objectFit: "contain" }}
        />
      ) : null}
      {title ? <h3 style={{ marginBottom: 8 }}>{title}</h3> : null}
      {text ? <p style={{ margin: 0, opacity: 0.85 }}>{text}</p> : null}
    </article>
  );
}
