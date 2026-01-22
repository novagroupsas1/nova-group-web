import Link from "next/link";
import type { Post } from "@/content/post";

export default function PostCard({ p }: { p: Post }) {
  return (
    <div className="card">
      <div style={{ fontWeight: 950 }}>{p.title}</div>
      <div className="small" style={{ marginTop: 6 }}>{p.date}</div>
      <p className="p" style={{ marginTop: 8, maxWidth: "none" }}>{p.excerpt}</p>
      <Link className="btn" href={`/blog/${p.slug}`}>Leer →</Link>
    </div>
  );
}
