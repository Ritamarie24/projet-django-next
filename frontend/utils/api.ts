// utils/api.ts

const API_URL = "http://127.0.0.1:8000/api"; // ton backend Django

// Connexion utilisateur 
export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error("Échec de connexion");

  const data = await res.json();
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  return data;
}

// Rafraîchissement du token JWT 
export async function refreshToken() {
  const refresh = localStorage.getItem("refresh_token");
  if (!refresh) return null;

  const res = await fetch(`${API_URL}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) return null;

  const data = await res.json();
  localStorage.setItem("access_token", data.access);
  return data.access;
}

// Récupération des produits (avec pagination) ---
export async function getProducts(page = 1) {
  let token = localStorage.getItem("access_token");

  // Si pas de token, on tente un refresh
  if (!token) token = await refreshToken();
  if (!token) throw new Error("Non authentifié");

  const res = await fetch(`${API_URL}/products/?page=${page}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  // Si le token est expiré, on essaie un refresh
  if (res.status === 401) {
    token = await refreshToken();
    if (!token) throw new Error("Session expirée");
    return getProducts(page); // réessaie avec le nouveau token
  }

  if (!res.ok) throw new Error("Erreur serveur");

  return res.json();
}

// Déconnexion
export function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}
