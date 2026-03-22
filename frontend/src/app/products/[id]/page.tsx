"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { getProduct, deleteProduct } from "@/lib/api";
import { getImageUrl } from "@/lib/image";
import PageTransition from "@/components/PageTransition";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const id = Number(params.id);
    if (!id) return;
    getProduct(id)
      .then(setProduct)
      .catch(() => router.push("/"))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  const handleDelete = async () => {
    if (!product || !confirm("Tem certeza que deseja excluir este produto?")) return;
    setDeleting(true);
    try {
      await deleteProduct(product.id);
      router.push("/");
    } catch (err) {
      console.error("Erro ao excluir:", err);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="animate-pulse max-w-4xl">
        <div className="h-4 bg-gray-100 rounded w-16 mb-8" />
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-gray-100 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-100 rounded w-3/4" />
            <div className="h-4 bg-gray-100 rounded w-1/4" />
            <div className="h-6 bg-gray-100 rounded w-1/3 mt-4" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-24 text-gray-400">Produto nao encontrado</div>;
  }

  const imageUrl = getImageUrl(product.image_url);

  return (
    <PageTransition>
      <div className="max-w-4xl">
        <Link href="/" className="text-sm text-gray-400 hover:text-gray-900 mb-8 inline-block">
          &larr; Voltar
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="aspect-square bg-gray-50 rounded-2xl overflow-hidden"
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            {product.category && (
              <span className="text-xs text-gray-400 uppercase tracking-wide">
                {product.category.name}
              </span>
            )}
            <h1 className="text-2xl font-semibold tracking-tight mt-1">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold mt-4">
              R$ {product.price.toFixed(2)}
            </p>

            {product.description && (
              <p className="mt-6 text-gray-500 leading-relaxed text-sm">
                {product.description}
              </p>
            )}

            <div className="mt-10 flex gap-3">
              <Link
                href={`/products/${product.id}/edit`}
                className="px-6 py-2.5 bg-gray-900 text-white text-sm rounded-full hover:bg-gray-800"
              >
                Editar
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-6 py-2.5 text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
              >
                {deleting ? "Excluindo..." : "Excluir"}
              </button>
            </div>

            <p className="mt-8 text-xs text-gray-300">
              Adicionado em {new Date(product.created_at).toLocaleDateString("pt-BR")}
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
