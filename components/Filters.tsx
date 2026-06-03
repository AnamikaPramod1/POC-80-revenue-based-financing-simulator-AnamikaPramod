type Props = {
  industry: string;
  setIndustry: (value: string) => void;
};

export default function Filters({
  industry,
  setIndustry,
}: Props) {
  return (
    <div className="bg-gray-900 rounded-lg p-5">
      <h2 className="text-xl font-bold mb-4">
        Filters
      </h2>

      <label className="block mb-2 text-gray-400">
        Industry
      </label>

      <select
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        className="w-full bg-black border border-gray-700 rounded p-2"
      >
        <option value="SaaS">SaaS</option>
        <option value="Ecommerce">Ecommerce</option>
        <option value="Retail">Retail</option>
      </select>
    </div>
  );
}