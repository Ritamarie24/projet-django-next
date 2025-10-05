'use client';

import { useState, useEffect } from "react";
import { getProducts } from "@/utils/api"; // fonction qu’on a créée dans utils/api.ts
import Link from "next/link";

export default function ProductPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const data = await getProducts(pageNumber); // Appel à l’API Django
      setProducts(data.results);
      setTotalPages(Math.ceil(data.count / 10)); // pagination basée sur 10 produits/page
    } catch (err) {
      console.error(err);
      setError("Erreur : reconnectez-vous");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Liste des produits</h2>

      {error && <p className="text-red-600 text-center">{error}</p>}

      {loading ? (
        <p className="text-center">Chargement...</p>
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
                <tr key={p.id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.price} €</td>
                  <td className="p-3">{p.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between mt-4">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="bg-gray-600 text-white px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-700"
            >
              Précédent
            </button>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="bg-gray-600 text-white px-4 py-2 rounded disabled:opacity-50 hover:bg-gray-700"
            >
              Suivant
            </button>
          </div>
        </>
      )}

      <div className="text-center mt-6">
        <Link
          href="/dashboard"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Retour au dashboard
        </Link>
      </div>
    </div>
  );
}
