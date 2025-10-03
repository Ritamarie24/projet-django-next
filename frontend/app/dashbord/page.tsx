'use client';

import { useEffect, useState } from "react";
import { refreshToken } from "@/utils/api";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [prevPage, setPrevPage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fonction pour récupérer les produits
  const fetchProducts = async (url = "http://127.0.0.1:8000/api/products/") => {
    try {
      let token = localStorage.getItem("access_token");

      // Si pas de token, tente le refresh
      if (!token) {
        token = await refreshToken();
      }

      if (!token) {
        setError("Veuillez vous reconnecter");
        return;
      }

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Token expiré
      if (res.status === 401) {
        token = await refreshToken();
        if (!token) {
          setError("Veuillez vous reconnecter");
          return;
        }
      }

      if (!res.ok) throw new Error(`Erreur: ${res.status}`);

      const data = await res.json();
      setProducts(data.results); // DRF paginé
      setNextPage(data.next);
      setPrevPage(data.previous);
    } catch (err) {
      console.error(err);
      setError("Impossible de récupérer les produits");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard - Liste des produits</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "15px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
            <strong>{p.name}</strong> - {p.price} € - {p.quantity} pcs
            {p.image && <div><img src={p.image} alt={p.name} width={100} /></div>}
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        {prevPage && <button onClick={() => fetchProducts(prevPage)} style={{ marginRight: "10px" }}>Précédent</button>}
        {nextPage && <button onClick={() => fetchProducts(nextPage)}>Suivant</button>}
      </div>
    </div>
  );
}
