"use client";

import { motion } from "framer-motion";
import { Category } from "@/types";

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (value: string) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onChange("")}
        className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${
          selected === ""
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        Todos
      </motion.button>
      {categories.map((cat) => (
        <motion.button
          key={cat.id}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(String(cat.id))}
          className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${
            selected === String(cat.id)
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {cat.name}
        </motion.button>
      ))}
    </div>
  );
}
