export async function wpQuery<T>(query: string, variables?: Record<string, any>): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT;
  if (!endpoint) throw new Error("Missing NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  const contentType = res.headers.get("content-type") || "";
  const text = await res.text();

  if (!contentType.includes("application/json")) {
    console.error("WPGraphQL NON-JSON RESPONSE", {
      status: res.status,
      contentType,
      endpoint,
      bodyStart: text.slice(0, 200),
    });
    throw new Error(`WPGraphQL did not return JSON (status ${res.status}). Got: ${contentType}`);
  }

  const json = JSON.parse(text);

  if (json.errors) {
    console.error("WPGraphQL ERROR", { status: res.status, errors: json.errors, endpoint });
    throw new Error("WPGraphQL Error");
  }

  return json.data;
}
