"use client";

import ProductForm from "@/components/ProductForm";
import { createProduct } from "@/lib/api";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Novo Produto</h1>
      <ProductForm
        onSubmit={async (data) => {
          await createProduct(data);
        }}
        submitLabel="Criar Produto"
      />
    </div>
  );
}
