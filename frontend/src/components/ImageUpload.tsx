"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { uploadImage } from "@/lib/api";
import { getImageUrl } from "@/lib/image";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");
    try {
      const url = await uploadImage(file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro no upload");
    } finally {
      setUploading(false);
    }
  };

  const imageUrl = getImageUrl(value || null);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Imagem
      </label>
      <div className="flex items-center gap-5">
        <AnimatePresence mode="wait">
          {imageUrl && (
            <motion.img
              key={imageUrl}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={imageUrl}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-xl"
            />
          )}
        </AnimatePresence>
        <label className="cursor-pointer inline-flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-100 hover:border-gray-300">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16v-8m-4 4l4-4 4 4m5 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2" />
          </svg>
          {uploading ? "Enviando..." : "Escolher imagem"}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}
