const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

/**
 * Generic API request helper using fetch. Handles token authentication and JSON parsing.
 * @param endpoint API endpoint path, e.g., "/recipes" or "recipes"
 * @param options Fetch options (method, body, etc.)
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("epicho_token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${API_BASE}${cleanEndpoint}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorDetail = "An unexpected error occurred.";
    try {
      const errJson = await response.json();
      errorDetail = errJson.detail || errJson.message || JSON.stringify(errJson);
    } catch {
      errorDetail = await response.text() || response.statusText;
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

// Simple wrapper exposing common API methods used by the frontend.
export const api = {
  createRecipe: (data: any) => apiRequest("/recipes", { method: "POST", body: JSON.stringify(data) }),
  createReel: (data: any) => apiRequest("/reels", { method: "POST", body: JSON.stringify(data) }),
  // Add more methods as needed, e.g., getRecipes, updateProfile, etc.
};