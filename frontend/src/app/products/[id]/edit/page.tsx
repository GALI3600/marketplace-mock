"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Product, ProductFormData } from "@/types";
import { getProduct, updateProduct } from "@/lib/api";
import ProductForm from "@/components/ProductForm";
import PageTransition from "@/components/PageTransition";

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = Number(params.id);
    if (!id) return;
    getProduct(id)
      .then(setProduct)
      .catch(() => router.push("/"))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="animate-pulse max-w-xl">
        <div className="h-8 bg-gray-100 rounded w-1/3 mb-8" />
        <div className="space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <div className="h-4 bg-gray-100 rounded w-1/4 mb-2" />
              <div className="h-12 bg-gray-100 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-24 text-gray-400">Produto nao encontrado</div>;
  }

  const initialData: ProductFormData = {
    name: product.name,
    description: product.description || "",
    price: String(product.price),
    image_url: product.image_url || "",
    category_id: product.category_id ? String(product.category_id) : "",
  };

  return (
    <PageTransition>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Editar Produto</h1>
      <ProductForm
        initialData={initialData}
        onSubmit={async (data) => {
          await updateProduct(product.id, data);
        }}
        submitLabel="Salvar Alteracoes"
      />
    </PageTransition>
  );
}
