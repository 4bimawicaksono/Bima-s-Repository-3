const fields = {
  spend: document.getElementById("spend"),
  impressions: document.getElementById("impressions"),
  clicks: document.getElementById("clicks"),
  conversions: document.getElementById("conversions"),
  revenue: document.getElementById("revenue")
};

const resultsEl = document.getElementById("results");
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");

function asNumber(input) {
  const num = Number(input.value);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

function safeDivide(a, b) {
  if (!b) return 0;
  return a / b;
}

function asCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}

function asPercent(value) {
  return `${value.toFixed(2)}%`;
}

function renderMetrics() {
  const spend = asNumber(fields.spend);
  const impressions = asNumber(fields.impressions);
  const clicks = asNumber(fields.clicks);
  const conversions = asNumber(fields.conversions);
  const revenue = asNumber(fields.revenue);

  const metrics = [
    { name: "CPC (Cost per Click)", value: asCurrency(safeDivide(spend, clicks)) },
    { name: "CPM (Cost per Mille)", value: asCurrency(safeDivide(spend * 1000, impressions)) },
    { name: "CPA (Cost per Acquisition)", value: asCurrency(safeDivide(spend, conversions)) },
    { name: "CTR (Click Through Rate)", value: asPercent(safeDivide(clicks * 100, impressions)) },
    { name: "CVR (Conversion Rate)", value: asPercent(safeDivide(conversions * 100, clicks)) },
    { name: "ROAS", value: `${safeDivide(revenue, spend).toFixed(2)}x` },
    { name: "Revenue per Click", value: asCurrency(safeDivide(revenue, clicks)) },
    { name: "Profit", value: asCurrency(revenue - spend) }
  ];

  resultsEl.innerHTML = metrics
    .map(
      (item) => `
        <article class="metric">
          <div class="metric-name">${item.name}</div>
          <div class="metric-value">${item.value}</div>
        </article>
      `
    )
    .join("");
}

function resetForm() {
  fields.spend.value = 0;
  fields.impressions.value = 0;
  fields.clicks.value = 0;
  fields.conversions.value = 0;
  fields.revenue.value = 0;
  renderMetrics();
}

calculateBtn.addEventListener("click", renderMetrics);
resetBtn.addEventListener("click", resetForm);

Object.values(fields).forEach((input) => {
  input.addEventListener("input", renderMetrics);
});

renderMetrics();
