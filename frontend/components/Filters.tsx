"use client";

type Props = {
sector: string;
setSector: (value: string) => void;
};

export default function Filters({
sector,
setSector,
}: Props) {
return ( <div className="space-y-4">


  <div>
    <h3 className="text-white font-semibold">
      Filters
    </h3>

    <p className="text-white/50 text-sm mt-1">
      Customize financing scenarios
    </p>
  </div>

  <select
    value={sector}
    onChange={(e) => setSector(e.target.value)}
    className="
      w-full
      bg-[#111827]
      text-white
      border
      border-white/10
      rounded-xl
      px-4
      py-3
      outline-none
      focus:border-cyan-500/40
      focus:ring-2
      focus:ring-cyan-500/20
    "
  >
    <option>SaaS</option>
    <option>E-Commerce</option>
    <option>FinTech</option>
    <option>Healthcare</option>
  </select>

</div>


);
}
