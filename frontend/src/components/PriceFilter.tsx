"use client";

interface PriceFilterProps {
  minPrice: string;
  maxPrice: string;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
}

export default function PriceFilter({
  minPrice,
  maxPrice,
  onMinChange,
  onMaxChange,
}: PriceFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Preco:</span>
      <input
        type="number"
        value={minPrice}
        onChange={(e) => onMinChange(e.target.value)}
        placeholder="Min"
        min="0"
        step="0.01"
        className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <span className="text-gray-400">-</span>
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => onMaxChange(e.target.value)}
        placeholder="Max"
        min="0"
        step="0.01"
        className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
