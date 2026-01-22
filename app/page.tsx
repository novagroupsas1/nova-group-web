import Link from "next/link";
import { services } from "@/content/services";
import { cases } from "@/content/cases";
import { posts } from "@/content/post";

function SectionHeader({
  title,
  subtitle,
  actionHref,
  actionLabel,
}: {
  title: string;
  subtitle: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
      <div>
        <h2 className="h2">{title}</h2>
        <p className="p" style={{ marginTop: 8 }}>{subtitle}</p>
      </div>

      {actionHref && actionLabel ? (
        <Link className="btn-ghost" href={actionHref} style={{ alignSelf: "center" }}>
          {actionLabel} →
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const topServices = services.slice(0, 6);
  const featuredCases = cases.slice(0, 2);
  const featuredPost = posts[0];

  return (
    <div className="container">
      {/* HERO */}
      <section
        className="card"
        style={{
          padding: 18,
          borderRadius: 18,
          background:
            "radial-gradient(900px 340px at 20% -10%, rgba(56,189,248,.22), transparent 60%), radial-gradient(820px 320px at 85% 0%, rgba(99,102,241,.22), transparent 60%), rgba(255,255,255,.03)",
        }}
      >
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <span className="badge">⚡ Entrega rápida</span>
          <span className="badge">🧠 Automatización e IA aplicada</span>
          <span className="badge">📈 Enfocados en resultados</span>
        </div>

        <h1 className="h1" style={{ marginTop: 14 }}>
          Software, automatización e IA para crecer tu negocio.
        </h1>

        <p className="p">
          Construimos productos digitales a medida: páginas web, sistemas internos, automatización de procesos e IA aplicada
          para reducir costos y escalar operaciones.
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
          <Link className="btn" href="/contacto">Agendar diagnóstico →</Link>
          <Link className="btn-ghost" href="/services">Ver servicios</Link>
          <Link className="btn-ghost" href="/casos">Ver casos</Link>
        </div>

        <div className="grid grid-3" style={{ marginTop: 16 }}>
          <div className="card">
            <div style={{ fontWeight: 950 }}>MVP en semanas</div>
            <p className="p" style={{ marginTop: 8 }}>
              Diseño + desarrollo + despliegue en ciclos cortos con entregables claros.
            </p>
          </div>
          <div className="card">
            <div style={{ fontWeight: 950 }}>Automatización real</div>
            <p className="p" style={{ marginTop: 8 }}>
              Menos tareas manuales, menos errores, más velocidad operativa.
            </p>
          </div>
          <div className="card">
            <div style={{ fontWeight: 950 }}>Escalable y mantenible</div>
            <p className="p" style={{ marginTop: 8 }}>
              Arquitectura pensada para crecer sin dolores: calidad, performance y soporte.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section style={{ marginTop: 28 }}>
        <SectionHeader
          title="Servicios principales"
          subtitle="Selecciona un servicio para ver el detalle y cotizar con enfoque correcto."
          actionHref="/services"
          actionLabel="Ver todos"
        />

        <div className="grid grid-3">
          {topServices.map((s) => (
            <div key={s.slug} className="card">
              <div style={{ fontWeight: 950 }}>{s.title}</div>
              <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>{s.summary}</p>

              <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                {s.bullets.slice(0, 3).map((b) => (
                  <span key={b} className="badge">{b}</span>
                ))}
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link className="btn" href={`/services/${s.slug}`}>Ver detalle →</Link>
                <Link className="btn-ghost" href={`/contacto?service=${encodeURIComponent(s.slug)}`}>Cotizar</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section style={{ marginTop: 28 }}>
        <SectionHeader
          title="Cómo trabajamos"
          subtitle="Proceso claro y rápido: diagnóstico, propuesta, ejecución y mejora."
        />

        <div className="grid grid-4">
          <div className="card">
            <div style={{ fontWeight: 950 }}>1) Diagnóstico</div>
            <p className="p" style={{ marginTop: 8 }}>Entendemos objetivos, alcance y prioridades.</p>
          </div>
          <div className="card">
            <div style={{ fontWeight: 950 }}>2) Propuesta</div>
            <p className="p" style={{ marginTop: 8 }}>Roadmap, tiempos, entregables y presupuesto claro.</p>
          </div>
          <div className="card">
            <div style={{ fontWeight: 950 }}>3) Ejecución</div>
            <p className="p" style={{ marginTop: 8 }}>UX/UI + desarrollo + QA en ciclos cortos.</p>
          </div>
          <div className="card">
            <div style={{ fontWeight: 950 }}>4) Deploy</div>
            <p className="p" style={{ marginTop: 8 }}>Lanzamiento, métricas y optimización continua.</p>
          </div>
        </div>
      </section>

      {/* CASOS DESTACADOS */}
      <section style={{ marginTop: 28 }}>
        <SectionHeader
          title="Casos destacados"
          subtitle="Resultados reales. Problema → solución → impacto."
          actionHref="/casos"
          actionLabel="Ver casos"
        />

        <div className="grid grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {featuredCases.map((c) => (
            <div key={c.slug} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <div style={{ fontWeight: 950 }}>{c.title}</div>
                <span className="badge">{c.industry}</span>
              </div>
              <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>{c.problem}</p>

              <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                {c.results.slice(0, 2).map((r) => (
                  <span key={r} className="badge">{r}</span>
                ))}
              </div>

              <div style={{ marginTop: 12 }}>
                <Link className="btn" href={`/casos/${c.slug}`}>Ver caso →</Link>
              </div>
            </div>
          ))}

          <div className="card" style={{ display: "grid", alignContent: "center" }}>
            <div style={{ fontWeight: 950, fontSize: 16 }}>¿Quieres un caso como estos?</div>
            <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>
              Agenda un diagnóstico y te proponemos una solución con roadmap y entregables.
            </p>
            <div style={{ marginTop: 12, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn" href="/contacto">Agendar diagnóstico →</Link>
              <Link className="btn-ghost" href="/services">Ver servicios</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG DESTACADO */}
      <section style={{ marginTop: 28 }}>
        <SectionHeader
          title="Blog"
          subtitle="Guías prácticas de software, automatización e IA aplicada."
          actionHref="/blog"
          actionLabel="Ver blog"
        />

        {featuredPost ? (
          <div className="card" style={{ display: "grid", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div style={{ fontWeight: 950, fontSize: 18 }}>{featuredPost.title}</div>
              <span className="badge">{featuredPost.date}</span>
            </div>
            <p className="p" style={{ marginTop: 0, maxWidth: "none" }}>{featuredPost.excerpt}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn" href={`/blog/${featuredPost.slug}`}>Leer →</Link>
              <Link className="btn-ghost" href="/blog">Ver más</Link>
            </div>
          </div>
        ) : (
          <div className="card">
            <div style={{ fontWeight: 950 }}>Muy pronto</div>
            <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>
              Publicaremos guías y casos para ayudarte a tomar mejores decisiones digitales.
            </p>
          </div>
        )}
      </section>

      {/* CTA FINAL + CONTACTARME */}
      <section
        className="card"
        style={{
          marginTop: 28,
          background:
            "radial-gradient(700px 240px at 10% 0%, rgba(34,197,94,.14), transparent 55%), rgba(255,255,255,.03)",
        }}
      >
        <h2 className="h2">Contactarme</h2>
        <p className="p">
          ¿Tienes una idea o un problema? Te ayudo a definir el mejor camino (web, software, automatización o IA).
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
          <Link className="btn" href="/contacto">Formulario →</Link>

          {/* WhatsApp: cambia el número */}
          <a className="btn-ghost" href="https://wa.me/573005473255" target="_blank" rel="noreferrer">
            WhatsApp →
          </a>

          <a className="btn-ghost" href="mailto:novagroupsas1@gmail.com?subject=Diagnóstico%20Nova%20Group">
            Email →
          </a>
        </div>

        <div className="small" style={{ marginTop: 10 }}>
          Respuesta en 24 horas hábiles · Lun–Vie
        </div>
      </section>
    </div>
  );
}
