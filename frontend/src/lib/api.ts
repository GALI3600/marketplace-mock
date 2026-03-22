const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Erro desconhecido" }));
    throw new Error(error.detail || `Erro ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// Products
export async function getProducts(params?: Record<string, string>) {
  const query = params ? `?${new URLSearchParams(params)}` : "";
  return fetchApi<import("@/types").ProductListResponse>(`/api/products${query}`);
}

export async function getProduct(id: number) {
  return fetchApi<import("@/types").Product>(`/api/products/${id}`);
}

export async function createProduct(data: Record<string, unknown>) {
  return fetchApi<import("@/types").Product>("/api/products", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateProduct(id: number, data: Record<string, unknown>) {
  return fetchApi<import("@/types").Product>(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteProduct(id: number) {
  return fetchApi<void>(`/api/products/${id}`, { method: "DELETE" });
}

// Categories
export async function getCategories() {
  return fetchApi<import("@/types").Category[]>("/api/categories");
}

export async function createCategory(name: string) {
  return fetchApi<import("@/types").Category>("/api/categories", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export async function deleteCategory(id: number) {
  return fetchApi<void>(`/api/categories/${id}`, { method: "DELETE" });
}

// Upload
export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Erro no upload" }));
    throw new Error(error.detail);
  }
  const data = await res.json();
  return data.url;
}
