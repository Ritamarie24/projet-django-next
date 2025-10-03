'use client';

import { useState, useEffect } from "react";
import { getProducts } from "@/utils/api"; // ← on utilise la fonction définie dans utils/api.ts
import Link from "next/link";

export default function ProductPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async (pageNumber = 1) => {
    setLoading(true);
    setError(""); // reset
    try {
      const data = await getProducts(pageNumber);
      setProducts(data.results || []);
      setTotalPages(Math.ceil(data.count / 10)); // ← 10 produits par page (DRF par défaut)
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erreur : reconnectez-vous");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Liste des produits</h2>

      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading ? (
        <p>Chargement...</p>
      ) : (
        <>
          <table className="min-w-full bg-white shadow-md rounded overflow-hidden">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3 text-left">Nom</th>
                <th className="p-3 text-left">Prix</th>
                <th className="p-3 text-left">Quantité</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.price} €</td>
                  <td className="p-3">{p.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-between mt-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="bg-gray-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Précédent
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="bg-gray-600 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Suivant
            </button>
          </div>
        </>
      )}

      <Link
        href="/dashboard"
        className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Retour au dashboard
      </Link>
    </div>
  );
}
