import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/content/post";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function BlogDetail({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) return notFound();

  return (
    <div className="container" style={{ maxWidth: 900 }}>
      <Link href="/blog" className="btn-ghost">← Volver</Link>

      <h1 className="h1" style={{ fontSize: 38, marginTop: 10 }}>{p.title}</h1>
      <div className="small" style={{ marginTop: 8 }}>{p.date}</div>

      <div className="card" style={{ marginTop: 16 }}>
        {p.content.map((para) => (
          <p key={para} className="p" style={{ maxWidth: "none" }}>{para}</p>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <Link className="btn" href="/contacto">¿Quieres implementar esto? →</Link>
      </div>
    </div>
  );
}
