import Button from "../ui/Button";

export default function BlogCategoryTabItem({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      onClick={onClick}
      classname={`relative pb-3 text-sm font-medium transition-colors
        ${isActive ? "text-black" : "text-gray-400 hover:text-gray-600"}
      `}
    >
      {label}

      {isActive && (
        <span className="absolute left-0 bottom-0 h-0.5 w-full bg-[#FFD409]" />
      )}
    </Button>
  );
}
