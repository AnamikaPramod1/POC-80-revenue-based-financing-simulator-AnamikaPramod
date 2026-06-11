"use client";

type Props = {
  sector: string;
  setSector: (value: string) => void;
};

export default function Filters({
  sector,
  setSector,
}: Props) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <h3 className="text-white font-medium mb-3">
        Filters
      </h3>

      <select
        value={sector}
        onChange={(e) => setSector(e.target.value)}
        className="w-full bg-[#111827] text-white border border-white/10 rounded-lg px-3 py-2"
      >
        <option>SaaS</option>
        <option>E-Commerce</option>
        <option>FinTech</option>
        <option>Healthcare</option>
      </select>
    </div>
  );
}