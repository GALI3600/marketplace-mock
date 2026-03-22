"use client";

import { useEffect, useState, useCallback } from "react";
import { Product, Category } from "@/types";
import { getProducts, getCategories } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import PriceFilter from "@/components/PriceFilter";
import Pagination from "@/components/Pagination";
import { ProductGridSkeleton } from "@/components/Skeleton";
import PageTransition from "@/components/PageTransition";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = { page: String(page) };
      if (search) params.search = search;
      if (categoryId) params.category_id = categoryId;
      if (minPrice) params.min_price = minPrice;
      if (maxPrice) params.max_price = maxPrice;

      const data = await getProducts(params);
      setProducts(data.items);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error("Erro ao buscar produtos:", err);
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, minPrice, maxPrice, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const handleFilterChange = () => {
    setPage(1);
  };

  return (
    <PageTransition>
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">Produtos</h1>
        <p className="mt-1 text-gray-500 text-sm">
          {total} produto{total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="space-y-6 mb-10">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            handleFilterChange();
          }}
        />
        <div className="flex flex-wrap items-center gap-4">
          <CategoryFilter
            categories={categories}
            selected={categoryId}
            onChange={(v) => {
              setCategoryId(v);
              handleFilterChange();
            }}
          />
          <div className="ml-auto">
            <PriceFilter
              minPrice={minPrice}
              maxPrice={maxPrice}
              onMinChange={(v) => {
                setMinPrice(v);
                handleFilterChange();
              }}
              onMaxChange={(v) => {
                setMaxPrice(v);
                handleFilterChange();
              }}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <ProductGridSkeleton />
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-gray-400 text-lg">Nenhum produto encontrado</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}

      <Pagination page={page} pages={pages} onChange={setPage} />
    </PageTransition>
  );
}
