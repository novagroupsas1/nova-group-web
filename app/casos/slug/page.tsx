import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default function CaseDetail({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) return notFound();

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <Link href="/casos" className="btn-ghost">← Volver</Link>

      <h1 className="h1" style={{ fontSize: 38, marginTop: 10 }}>{c.title}</h1>
      <div style={{ marginTop: 10 }}><span className="badge">{c.industry}</span></div>

      <div className="card" style={{ marginTop: 16 }}>
        <h2 className="h2">Problema</h2>
        <p className="p" style={{ maxWidth: "none" }}>{c.problem}</p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2 className="h2">Solución</h2>
        <p className="p" style={{ maxWidth: "none" }}>{c.solution}</p>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h2 className="h2">Resultados</h2>
        <ul style={{ marginTop: 10, paddingLeft: 18, color: "rgba(255,255,255,.86)" }}>
          {c.results.map((r) => <li key={r} style={{ marginTop: 6 }}>{r}</li>)}
        </ul>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link className="btn" href="/contacto">Quiero algo similar →</Link>
        <Link className="btn-ghost" href="/services">Ver servicios</Link>
      </div>
    </div>
  );
}
