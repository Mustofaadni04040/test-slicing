export default function Search({
  placeholder,
  onSearch,
}: {
  placeholder: string;
  onSearch: (q: string) => void;
}) {
  return (
    <div className="flex items-center gap-2 border border-slate-200 rounded-sm pl-3 max-w-75">
      <label htmlFor="input">
        <img
          src="/assets/icons/search-normal.svg"
          alt="search-icon"
          className="w-5 h-5"
        />
      </label>
      <input
        id="input"
        className="placeholder:text-sm placeholder:text-slate-400 w-full px-3 py-2 outline-none"
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
}
