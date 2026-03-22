"use client";

import { useState } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [input, setInput] = useState(value);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onChange(input);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          if (e.target.value === "") onChange("");
        }}
        placeholder="Buscar produtos..."
        className="w-full bg-gray-50 rounded-xl pl-11 pr-4 py-3 text-sm placeholder:text-gray-400 border border-transparent focus:border-gray-300 focus:bg-white"
      />
    </form>
  );
}
