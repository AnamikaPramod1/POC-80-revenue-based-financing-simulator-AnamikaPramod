type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function RevenueSlider({
  value,
  onChange,
}: Props) {
  return (
    <div className="bg-gray-900 p-4 rounded-lg">
      <h2 className="mb-3 font-semibold">
        Monthly Revenue
      </h2>

      <input
        type="range"
        min="10000"
        max="500000"
        step="10000"
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        className="w-full"
      />

      <p className="mt-2">
        ${value.toLocaleString()}
      </p>
    </div>
  );
}
