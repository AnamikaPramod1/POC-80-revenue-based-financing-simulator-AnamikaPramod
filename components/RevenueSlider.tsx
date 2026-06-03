"use client";

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function RevenueSlider({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-gray-800">
          Monthly Revenue
        </h2>

        <span className="text-blue-700 font-bold">
          ${value.toLocaleString()}
        </span>
      </div>

      <input
        type="range"
        min="10000"
        max="500000"
        step="10000"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-600"
      />

      <div className="flex justify-between text-xs text-gray-500">
        <span>$10K</span>
        <span>$250K</span>
        <span>$500K</span>
      </div>
    </div>
  );
}