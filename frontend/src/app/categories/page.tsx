"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Category } from "@/types";
import { getCategories, createCategory, deleteCategory } from "@/lib/api";
import PageTransition from "@/components/PageTransition";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setError("");
    try {
      const cat = await createCategory(newName.trim());
      setCategories([...categories, cat]);
      setNewName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar categoria");
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Excluir a categoria "${name}"?`)) return;
    try {
      await deleteCategory(id);
      setCategories(categories.filter((c) => c.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao excluir categoria");
    }
  };

  return (
    <PageTransition>
      <div className="max-w-xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">Categorias</h1>
          <Link href="/" className="text-sm text-gray-400 hover:text-gray-900">
            &larr; Voltar
          </Link>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleCreate} className="flex gap-2 mb-8">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nome da nova categoria..."
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-gray-900 focus:bg-white"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-gray-900 text-white rounded-full text-sm hover:bg-gray-800"
          >
            Criar
          </button>
        </form>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse h-14 bg-gray-50 rounded-xl" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            Nenhuma categoria cadastrada
          </div>
        ) : (
          <ul className="space-y-2">
            <AnimatePresence>
              {categories.map((cat) => (
                <motion.li
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-between px-5 py-4 bg-gray-50 rounded-xl"
                >
                  <span className="text-sm font-medium">{cat.name}</span>
                  <button
                    onClick={() => handleDelete(cat.id, cat.name)}
                    className="text-xs text-gray-400 hover:text-red-500"
                  >
                    Excluir
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </PageTransition>
  );
}
