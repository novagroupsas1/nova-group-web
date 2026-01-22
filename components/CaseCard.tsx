import Link from "next/link";
import type { CaseStudy } from "@/content/cases";

export default function CaseCard({ c }: { c: CaseStudy }) {
  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <div style={{ fontWeight: 950 }}>{c.title}</div>
        <span className="badge">{c.industry}</span>
      </div>
      <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>{c.problem}</p>
      <Link className="btn" href={`/casos/${c.slug}`} style={{ marginTop: 10 }}>
        Ver caso →
      </Link>
    </div>
  );
}
