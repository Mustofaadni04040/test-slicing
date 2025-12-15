type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  variant?: "summary" | "detail";
  index?: number;
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  variant = "summary",
  index,
}: StatCardProps) {
  const activeDetail = variant === "detail" && index === 0;
  return (
    <div
      className={`rounded-lg border border-slate-200 bg-white p-5 ${
        variant === "summary"
          ? "grid grid-cols-4"
          : "grid grid-rows-2 first:bg-primary"
      }`}
    >
      {/* left */}
      <div className={variant === "summary" ? "col-span-2" : "order-last"}>
        {icon && (
          <img
            src={icon}
            alt={title}
            className={`mb-2 ${
              variant === "summary" ? "h-10 w-10" : "h-8 w-8"
            }`}
          />
        )}

        <div className="space-y-2">
          <p
            className={`text-[16px] font-medium ${
              activeDetail ? "text-white" : "text-slate-500"
            }`}
          >
            {title}
          </p>

          {subtitle && (
            <p
              className={`mt-1 text-xs ${
                activeDetail ? "text-white" : "text-slate-400"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* value */}
      <h3
        className={`font-bold ${
          variant === "summary"
            ? "col-span-2 text-right text-2xl text-slate-900"
            : index === 0
            ? "text-3xl text-white"
            : "text-3xl text-slate-900"
        }`}
      >
        {value}
      </h3>
    </div>
  );
}
