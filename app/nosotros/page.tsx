import Link from "next/link";

export default function NosotrosPage() {
  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <h1 className="h1" style={{ fontSize: 36 }}>Nosotros</h1>
      <p className="p">
        Somos Nova Group. Construimos soluciones digitales con foco en velocidad, claridad y resultados medibles.
      </p>

      <div className="grid grid-3">
        <div className="card"><div style={{ fontWeight: 950 }}>Misión</div><p className="p">Ayudar a empresas a operar mejor con software y automatización.</p></div>
        <div className="card"><div style={{ fontWeight: 950 }}>Enfoque</div><p className="p">Entregas rápidas, comunicación clara y mejora continua.</p></div>
        <div className="card"><div style={{ fontWeight: 950 }}>Calidad</div><p className="p">Buenas prácticas, pruebas y escalabilidad.</p></div>
      </div>

      <div style={{ marginTop: 16 }}>
        <Link className="btn" href="/contacto">Agendar diagnóstico →</Link>
      </div>
    </div>
  );
}
