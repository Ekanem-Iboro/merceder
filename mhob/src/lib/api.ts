/* eslint-disable @typescript-eslint/no-explicit-any */
const API_BASE = import.meta.env.VITE_API_URL;

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

async function uploadFile(
  file: File,
): Promise<{ imageUrl: string; filename: string }> {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Upload failed" }));
    throw new Error(err.error || `Upload failed: HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{
        token: string;
        user: { id: string; name: string; email: string; role: string };
      }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    me: () =>
      request<{ id: string; name: string; email: string; role: string }>(
        "/auth/me",
      ),
  },

  leads: {
    list: () => request<any[]>("/leads"),
    get: (id: string) => request<any>(`/leads/${id}`),
    create: (data: any) =>
      request<any>("/leads", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request<any>(`/leads/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/leads/${id}`, { method: "DELETE" }),
  },

  services: {
    list: () => request<any[]>("/services"),
    get: (id: string) => request<any>(`/services/${id}`),
    create: (data: any) =>
      request<any>("/services", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request<any>(`/services/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/services/${id}`, { method: "DELETE" }),
  },

  blog: {
    list: () => request<any[]>("/blog-posts"),
    get: (id: string) => request<any>(`/blog-posts/${id}`),
    create: (data: any) =>
      request<any>("/blog-posts", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      request<any>(`/blog-posts/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/blog-posts/${id}`, { method: "DELETE" }),
  },

  portfolio: {
    list: () => request<any[]>("/portfolio"),
    get: (id: string) => request<any>(`/portfolio/${id}`),
    create: (data: any) =>
      request<any>("/portfolio", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      request<any>(`/portfolio/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/portfolio/${id}`, { method: "DELETE" }),
  },

  users: {
    list: () => request<any[]>("/users"),
    create: (data: any) =>
      request<any>("/users", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request<any>(`/users/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/users/${id}`, { method: "DELETE" }),
  },

  settings: {
    get: () => request<any>("/settings"),
    update: (data: any) =>
      request<any>("/settings", { method: "PUT", body: JSON.stringify(data) }),
  },

  content: {
    get: () => request<any>("/content"),
    updateSection: (section: string, data: any) =>
      request<any>(`/content/${section}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },

  upload: uploadFile,
};
