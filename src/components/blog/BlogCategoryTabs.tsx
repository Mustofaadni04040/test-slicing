import { useState } from "react";
import BlogCategoryTabItem from "./BlogCategoryTabItem";
import Button from "../ui/Button";

const DEFAULT_CATEGORIES = [
  { id: "all", label: "All Topics" },
  { id: "technology", label: "Technology" },
  { id: "education", label: "Education" },
  { id: "data-science", label: "Data Science" },
];

export default function BlogCategoryTabs({
  categories = DEFAULT_CATEGORIES,
  onChange,
}: {
  categories?: { id: string; label: string }[];
  onChange?: (id: string) => void;
}) {
  const [active, setActive] = useState("all");

  console.log(active);

  const handleChange = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div className="flex items-center gap-6 border-b">
      <Button classname="pb-3" onClick={() => {}}>
        <img src="/assets/icons/plus.svg" alt="plus-icon" className="w-5 h-5" />
      </Button>
      {categories.map((cat) => (
        <BlogCategoryTabItem
          key={cat.id}
          label={cat.label}
          isActive={active === cat.id}
          onClick={() => handleChange(cat.id)}
        />
      ))}
    </div>
  );
}
