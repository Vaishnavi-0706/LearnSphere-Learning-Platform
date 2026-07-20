import { Search } from "lucide-react";
export default function SearchBar({ value, onChange }) {
  return (
    <label className="relative block w-full lg:w-80">
      <span className="sr-only">Search for courses</span>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={19}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for courses..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
      />
    </label>
  );
}
