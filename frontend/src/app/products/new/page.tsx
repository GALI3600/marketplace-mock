"use client";

import ProductForm from "@/components/ProductForm";
import PageTransition from "@/components/PageTransition";
import { createProduct } from "@/lib/api";

export default function NewProductPage() {
  return (
    <PageTransition>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Novo Produto</h1>
      <ProductForm
        onSubmit={async (data) => {
          await createProduct(data);
        }}
        submitLabel="Criar Produto"
      />
    </PageTransition>
  );
}
