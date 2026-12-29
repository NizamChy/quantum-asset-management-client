import { auth } from "./firebase";

const API_URL = import.meta.env.VITE_API_URL || "https://quantum-asset-management-server.vercel.app";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  { method = "GET", body, signedIn = false }: { method?: string; body?: unknown; signedIn?: boolean } = {},
) {
  const headers: Record<string, string> = {};
  if (body) headers["content-type"] = "application/json";
  if (signedIn) {
    await auth.authStateReady(); // on a fresh page load the login is restored first
    const token = await auth.currentUser?.getIdToken();
    if (token) headers.authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Could not reach the server", 0);
  }

  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = (data as { message?: string } | null)?.message || "Something went wrong";
    throw new ApiError(message, response.status);
  }
  return data as T;
}
