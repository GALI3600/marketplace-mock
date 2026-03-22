"use client";

import { motion } from "framer-motion";

interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, pages, onChange }: PaginationProps) {
  if (pages <= 1) return null;

  const getPageNumbers = () => {
    const nums: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(pages, page + 2);
    for (let i = start; i <= end; i++) {
      nums.push(i);
    }
    return nums;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-16">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Anterior
      </button>
      {getPageNumbers().map((num) => (
        <motion.button
          key={num}
          whileTap={{ scale: 0.9 }}
          onClick={() => onChange(num)}
          className={`w-9 h-9 rounded-full text-sm flex items-center justify-center ${
            num === page
              ? "bg-gray-900 text-white"
              : "text-gray-500 hover:bg-gray-100"
          }`}
        >
          {num}
        </motion.button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= pages}
        className="px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Proximo
      </button>
    </div>
  );
}
