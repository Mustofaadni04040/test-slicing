import { useState } from "react";
import Button from "../ui/Button";

type TopRequestItem = {
  name: string;
  value: number;
};

type TopRequestProps = {
  data: TopRequestItem[];
};

export default function DashboardTopRequestChart({ data }: TopRequestProps) {
  const [onChangePeriod, setOnchangePeriod] = useState<"month" | "year">(
    "month"
  );

  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">Top</p>
          <h3 className="text-sm font-semibold text-slate-800">Request</h3>
        </div>

        {/* toggle */}
        <div className="flex rounded-lg bg-slate-100 text-xs">
          {[
            { label: "Month", value: "month" as const },
            { label: "Year", value: "year" as const },
          ].map((item) => (
            <Button
              key={item.value}
              classname={`px-5 py-2 text-sm text-slate-500 ${
                onChangePeriod === item.value
                  ? "bg-primary text-white rounded-lg transition duration-400 ease-in-out"
                  : ""
              }`}
              onClick={() => setOnchangePeriod(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      {/* chart */}
      <div className="space-y-4 border-t pt-3">
        {data.map((item) => {
          const percent = (item.value / maxValue) * 100;
          console.log(item.name, percent);

          return (
            <div key={item.name}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="text-slate-600">{item.name}</span>
                <span className="text-slate-700 font-medium">{item.value}</span>
              </div>

              <div className="relative h-4 rounded bg-slate-100">
                <div
                  className="absolute left-0 top-0 h-4 rounded bg-primary transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* footer scale */}
      <div className="mt-4 flex justify-between text-xs text-slate-400">
        <span>0</span>
        <span>25k</span>
        <span>50k</span>
        <span>75k</span>
        <span>150k</span>
      </div>
    </section>
  );
}
