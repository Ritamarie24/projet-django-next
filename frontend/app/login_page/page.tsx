'use client';

import { useState } from "react";
import { login } from "@/utils/api"; // ✅ seul import nécessaire
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      router.push("/dashboard"); // redirige vers le dashboard
    } catch (err) {
      setError("Identifiants invalides");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow rounded mt-20">
      <h2 className="text-xl font-bold mb-4">Connexion</h2>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleLogin} className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Se connecter
        </button>
      </form>
    </div>
  );
}
