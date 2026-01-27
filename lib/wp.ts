// lib/wp.ts
type WPGraphQLError = {
  message: string;
  locations?: Array<{ line: number; column: number }>;
  path?: string[];
  extensions?: Record<string, any>;
};

type WPGraphQLResponse<T> = {
  data?: T;
  errors?: WPGraphQLError[];
};

export async function wpQuery<T>(
  query: string,
  variables?: Record<string, any>
): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT;

  if (!endpoint) {
    throw new Error("Missing NEXT_PUBLIC_WP_GRAPHQL_ENDPOINT");
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
    // ISR cache en Next (server fetch)
    next: { revalidate: 60 },
  });

  const contentType = res.headers.get("content-type") || "";
  const raw = await res.text();

  // Si Cloudflare/Wordfence bloquea, suele devolver HTML "Just a moment..."
  if (!contentType.includes("application/json")) {
    console.error("WPGraphQL NON-JSON RESPONSE", {
      status: res.status,
      contentType,
      endpoint,
      bodyStart: raw.slice(0, 250),
    });
    throw new Error(
      `WPGraphQL did not return JSON (status ${res.status}). Got: ${contentType}`
    );
  }

  let json: WPGraphQLResponse<T>;
  try {
    json = JSON.parse(raw);
  } catch (e) {
    console.error("WPGraphQL INVALID JSON", {
      endpoint,
      status: res.status,
      bodyStart: raw.slice(0, 250),
    });
    throw new Error("WPGraphQL returned invalid JSON");
  }

  if (json.errors?.length) {
    console.error("WPGraphQL ERROR", {
      status: res.status,
      errors: json.errors,
      endpoint,
    });
    throw new Error("WPGraphQL Error");
  }

  if (!json.data) {
    console.error("WPGraphQL EMPTY DATA", { status: res.status, endpoint });
    throw new Error("WPGraphQL returned no data");
  }

  return json.data;
}
