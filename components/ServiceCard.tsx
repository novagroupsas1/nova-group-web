import Link from "next/link";
import type { Service } from "@/content/services";

export default function ServiceCard({ s }: { s: Service }) {
  return (
    <div className="card">
      <div style={{ fontWeight: 950, fontSize: 16 }}>{s.title}</div>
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
  );
}
