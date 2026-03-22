"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Product, ProductFormData } from "@/types";
import { getProduct, updateProduct } from "@/lib/api";
import ProductForm from "@/components/ProductForm";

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
    return <div className="text-center py-12 text-gray-500">Carregando...</div>;
  }

  if (!product) {
    return <div className="text-center py-12 text-gray-500">Produto nao encontrado</div>;
  }

  const initialData: ProductFormData = {
    name: product.name,
    description: product.description || "",
    price: String(product.price),
    image_url: product.image_url || "",
    category_id: product.category_id ? String(product.category_id) : "",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Editar Produto</h1>
      <ProductForm
        initialData={initialData}
        onSubmit={async (data) => {
          await updateProduct(product.id, data);
        }}
        submitLabel="Salvar Alteracoes"
      />
    </div>
  );
}
