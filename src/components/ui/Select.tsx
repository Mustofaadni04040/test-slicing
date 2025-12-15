export default function Select({
  label,
  options,
  defaultValue,
}: {
  label: string;
  options: string[];
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col w-full">
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select className="w-full rounded-lg border px-3 py-2 text-sm">
        {options.map((option) => (
          <option key={option} value={option} defaultValue={defaultValue}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
