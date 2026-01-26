export async function wpQuery<T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT;
  if (!endpoint) throw new Error("Missing NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }, // cache 60s
  });

  const contentType = res.headers.get("content-type") || "";

  //  Si te llega HTML (Cloudflare/login/redirect), NO intentes res.json()
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    console.error("WPGraphQL NON-JSON RESPONSE", {
      status: res.status,
      contentType,
      endpoint,
      bodyStart: text.slice(0, 200),
    });
    throw new Error(
      `WPGraphQL did not return JSON (status ${res.status}). Got: ${contentType}`
    );
  }

  const json = await res.json();

  // Si WP devuelve errores GraphQL
  if (!res.ok || json?.errors) {
    console.error("WPGraphQL ERROR", {
      status: res.status,
      errors: json?.errors,
      endpoint,
    });
    throw new Error("WPGraphQL Error");
  }

  return json.data as T;
}

const MI_QUERY = `
  query {
    # Add your GraphQL query here
  }
`;

let data: any = null;

try {
  data = await wpQuery(MI_QUERY);
} catch (e) {
  console.error("Home wpQuery failed:", e);
  // fallback para no tumbar el deploy
}
console.log("Home wpQuery data:", data);