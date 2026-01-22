import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) return notFound();

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <Link href="/services" className="btn-ghost">← Volver</Link>

      <h1 className="h1" style={{ fontSize: 38, marginTop: 10 }}>{s.title}</h1>
      <p className="p">{s.description}</p>

      <div className="card" style={{ marginTop: 16 }}>
        <h2 className="h2">¿Qué incluye?</h2>
        <ul style={{ marginTop: 10, paddingLeft: 18, color: "rgba(255,255,255,.86)" }}>
          {s.bullets.map((b) => <li key={b} style={{ marginTop: 6 }}>{b}</li>)}
        </ul>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link className="btn" href={`/contacto?service=${encodeURIComponent(s.slug)}`}>Agendar diagnóstico →</Link>
        <Link className="btn-ghost" href="/contacto">Hablar con nosotros</Link>
      </div>
    </div>
  );
}
