// app/layout.tsx
import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Dashboard',
  description: 'Application e-commerce minimale',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-100 text-gray-800">
        <header className="bg-blue-600 text-white p-4 shadow-md">
          <h1 className="text-xl font-bold">Mon Dashboard</h1>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
