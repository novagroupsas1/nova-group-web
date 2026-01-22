import { site } from "@/lib/site";
import { services } from "@/content/services";
import { cases } from "@/content/cases";
import { posts } from "@/content/post";

export default function sitemap() {
  const base = site.url;

  const staticRoutes = [
    "",
    "/services",
    "/casos",
    "/blog",
    "/nosotros",
    "/contacto",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const caseRoutes = cases.map((c) => ({
    url: `${base}/casos/${c.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseRoutes, ...blogRoutes];
}
