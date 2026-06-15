"use client";

type Props = {
value: number;
onChange: (value: number) => void;
};

export default function RevenueSlider({
value,
onChange,
}: Props) {
return ( <div className="space-y-5"> <div className="flex justify-between items-center"> <span className="text-white/70 text-sm">
Adjust Monthly Revenue </span>


    <span className="text-cyan-300 font-bold text-xl">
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
    className="w-full accent-cyan-500 cursor-pointer"
  />

  <div className="flex justify-between text-xs text-white/50">
    <span>$10K</span>
    <span>$250K</span>
    <span>$500K</span>
  </div>
</div>


);
}
