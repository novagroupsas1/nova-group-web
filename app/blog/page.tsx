import { posts } from "@/content/post";
import PostCard from "@/components/PostCard";

export default function BlogPage() {
  return (
    <div className="container">
      <h1 className="h1" style={{ fontSize: 36 }}>Blog</h1>
      <p className="p">Guías de software, automatización e IA aplicada.</p>

      <div className="grid grid-3">
        {posts.map((p) => <PostCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}
