export default async function fetchFn(url, options = {}) {
  const { method = "GET", body, headers = {}, ...rest } = options;

  // Avoid double slashes if someone passes "/temples" instead of "temples"
  const cleanUrl = url.startsWith("/") ? url.slice(1) : url;

  const res = await fetch(`/api/${cleanUrl}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    // Automatically stringify plain JS objects; pass strings/FormData as-is
    body: body && typeof body === "object" ? JSON.stringify(body) : body,
    ...rest,
  });

  const data = await res.json().catch(() => null);

  // Throw an Error so TanStack Query automatically triggers `isError` / `onError`
  if (!res.ok) {
    throw new Error(
      data?.error || data?.message || `Request failed (${res.status})`,
    );
  }

  return data;
}
