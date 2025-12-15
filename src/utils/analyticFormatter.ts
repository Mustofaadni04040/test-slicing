type TimeSeries = Record<
  string,
  {
    "4. close": string;
  }
>;

export function groupByMonth(timeSeries: TimeSeries) {
  const monthly: Record<string, number[]> = {};

  Object.entries(timeSeries).forEach(([date, data]) => {
    const month = new Date(date).toLocaleString("en-US", {
      month: "short",
    });

    if (!monthly[month]) {
      monthly[month] = [];
    }

    monthly[month].push(Number(data["4. close"]));
  });

  return Object.entries(monthly).map(([month, values]) => ({
    month,
    value: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
  }));
}
