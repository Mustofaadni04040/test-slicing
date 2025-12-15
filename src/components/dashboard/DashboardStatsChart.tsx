import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { statsDataChart } from "../../utils/statsData";
import Button from "../ui/Button";
import { useEffect, useState } from "react";
import { getTimeline } from "../../services/analytics.service";
import { useDispatch, useSelector } from "react-redux";
import { setTimeline } from "../../redux/analytics/analyticsSlice";
import { groupByMonth } from "../../utils/analyticFormatter";
import type { RootState } from "../../redux";

export default function DashboardStatsChart() {
  const [onChangePeriod, setOnchangePeriod] = useState<
    "month" | "year" | "adv"
  >("month");
  const dispatch = useDispatch();
  const { timeline } = useSelector((state: RootState) => state.analytics);
  console.log(timeline);

  useEffect(() => {
    const getAnalyticsTimeline = async () => {
      try {
        const data = await getTimeline();
        const timeSeries = data["Time Series (Daily)"];
        console.log(timeSeries);

        if (onChangePeriod === "month") {
          dispatch(setTimeline(groupByMonth(timeSeries)));
        }

        // not finished
        if (onChangePeriod === "year") {
          dispatch(setTimeline(statsDataChart));
        }

        // not finished
        if (onChangePeriod === "adv") {
          dispatch(setTimeline(statsDataChart));
        }
      } catch (error) {
        console.log(error);
      }
    };

    getAnalyticsTimeline();
  }, [dispatch, onChangePeriod]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">
          Statistics Overview
        </h3>

        <div className="flex rounded-lg bg-slate-100">
          {[
            { label: "Month", value: "month" as const },
            { label: "Year", value: "year" as const },
            { label: "Adv", value: "adv" as const },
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
      {/* saya menggunakan perhitungan rata rata penutupan harian / close price */}
      <div className="overflow-auto md:overflow-hidden ">
        <div className="min-w-180 sm:min-w-full h-75 md:h-122.5">
          <ResponsiveContainer width="100%" height={490}>
            <AreaChart data={timeline}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="50%" stopColor="#5575a5" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#5575a5" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) =>
                  `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
              />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="value"
                stroke="#5575a5"
                strokeWidth={4}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
