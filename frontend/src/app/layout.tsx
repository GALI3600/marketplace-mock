import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Marketplace de produtos com CRUD completo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="bg-white min-h-screen font-sans text-gray-900 antialiased">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              marketplace
            </Link>
            <nav className="flex items-center gap-6">
              <Link
                href="/categories"
                className="text-sm text-gray-500 hover:text-gray-900"
              >
                Categorias
              </Link>
              <Link
                href="/products/new"
                className="text-sm bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-800"
              >
                Novo Produto
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-12">{children}</main>
      </body>
    </html>
  );
}
