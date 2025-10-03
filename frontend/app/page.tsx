// app/page.tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Bienvenue sur votre dashboard</h2>
      <p className="mb-4">Gérez vos produits et vos clients ici.</p>
      <Link
        href="/produit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Voir les produits
      </Link>
    </div>
  );
}
