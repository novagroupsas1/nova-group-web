import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,.08)", marginTop: 34 }}>
      <div className="container" style={{ paddingTop: 18, paddingBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 950 }}>Nova Group</div>
            <div className="small" style={{ marginTop: 6 }}>
              Software · Automatización · IA
            </div>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <Link href="/services">Servicios</Link>
            <Link href="/casos">Casos</Link>
            <Link href="/contacto">Contacto</Link>
          </div>
        </div>

        <hr className="hr" />

        <div className="small">© {new Date().getFullYear()} Nova Group. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}
