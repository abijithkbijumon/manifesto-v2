const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:8000";

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, { cache: "no-store" });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`API ${res.status} ${res.statusText}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export type Category = {
  id: string;
  name: string;
  description?: string | null;
};

export type PromiseItem = {
  id: string;
  title: string;
  description?: string | null;
  categoryId?: string | null;
  status?: string | null;
  progress?: number | null;
  featured?: boolean | null;
  priority?: string | null;
};

export function getCategories() {
  return fetchJson<Category[]>("/categories/");
}

export function getPromises() {
  return fetchJson<PromiseItem[]>("/promises/");
}

