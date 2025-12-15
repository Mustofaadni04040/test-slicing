export async function getTimeline() {
  const res = await fetch(
    "https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&apikey=demo"
  );
  return res.json();
}
