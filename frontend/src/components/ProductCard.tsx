"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { getImageUrl } from "@/lib/image";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const imageUrl = getImageUrl(product.image_url);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <Link href={`/products/${product.id}`} className="group block">
        <div className="aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden">
          {imageUrl ? (
            <motion.img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>
        <div className="mt-3">
          {product.category && (
            <p className="text-xs text-gray-400 mb-0.5">{product.category.name}</p>
          )}
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 truncate">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            R$ {product.price.toFixed(2)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
