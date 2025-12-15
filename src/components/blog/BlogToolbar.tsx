import Search from "../ui/Search";
import ViewToggle from "../ui/ViewToggle";

export default function BlogToolbar({
  view,
  setView,
  onSearch,
}: {
  view: string;
  setView: (view: string) => void;
  onSearch: (q: string) => void;
}) {
  return (
    <section className="max-w-325 mx-auto my-6">
      <div className="flex items-center gap-3">
        <Search placeholder="Search blogs" onSearch={onSearch} />
        <ViewToggle view={view} onChange={setView} />
      </div>
    </section>
  );
}
