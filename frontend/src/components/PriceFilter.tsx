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
      <span className="text-xs text-gray-400 uppercase tracking-wide">Preco</span>
      <input
        type="number"
        value={minPrice}
        onChange={(e) => onMinChange(e.target.value)}
        placeholder="Min"
        min="0"
        step="0.01"
        className="w-24 bg-gray-50 rounded-lg px-3 py-2 text-sm border border-transparent focus:border-gray-300 focus:bg-white"
      />
      <span className="text-gray-300">—</span>
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => onMaxChange(e.target.value)}
        placeholder="Max"
        min="0"
        step="0.01"
        className="w-24 bg-gray-50 rounded-lg px-3 py-2 text-sm border border-transparent focus:border-gray-300 focus:bg-white"
      />
    </div>
  );
}
