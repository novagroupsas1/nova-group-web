import { cases } from "@/content/cases";
import CaseCard from "@/components/CaseCard";

export default function CasosPage() {
  return (
    <div className="container">
      <h1 className="h1" style={{ fontSize: 36 }}>Casos</h1>
      <p className="p">Problema → solución → resultados. Casos reales y replicables.</p>

      <div className="grid grid-3">
        {cases.map((c) => <CaseCard key={c.slug} c={c} />)}
      </div>
    </div>
  );
}
