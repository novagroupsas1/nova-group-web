import Link from "next/link";

const links = [
  { href: "/services", label: "Servicios" },
  { href: "/casos", label: "Casos" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  return (
    <header style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link href="/" style={{ fontWeight: 950, letterSpacing: -0.3 }}>
          Nova Group
        </Link>

        <nav style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ opacity: 0.9 }}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
