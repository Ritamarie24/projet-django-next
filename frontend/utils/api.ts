const API_URL = "http://127.0.0.1:8000"; // ton backend Django

// === LOGIN ===
export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/api/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!res.ok) throw new Error("Erreur de connexion");

  const data = await res.json();
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);

  return data;
}

// === REFRESH TOKEN ===
export async function refreshToken(): Promise<string | null> {
  const refresh = localStorage.getItem("refresh_token");
  if (!refresh) return null;

  const res = await fetch(`${API_URL}/api/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!res.ok) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return null;
  }

  const data = await res.json();
  localStorage.setItem("access_token", data.access);
  return data.access;
}

// === GET PRODUCTS (pagination DRF) ===
export async function getProducts(page: number = 1) {
  let token = localStorage.getItem("access_token");
  if (!token) token = await refreshToken();
  if (!token) throw new Error("Non authentifié");

  const res = await fetch(`${API_URL}/api/products/?page=${page}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (res.status === 401) {
    token = await refreshToken();
    if (!token) throw new Error("Reconnectez-vous");
    return getProducts(page); // relance la requête après refresh
  }

  if (!res.ok) throw new Error("Erreur API Produits");

  return res.json(); // {count, next, previous, results}
}

// === LOGOUT ===
export function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}
