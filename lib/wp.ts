export async function wpQuery<T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT;

  if (!endpoint) throw new Error("Missing NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }, // cache 60s
  });

  const json = await res.json();

  if (json.errors) {
    console.error(json.errors);
    throw new Error("WPGraphQL Error");
  }

  return json.data;
}
