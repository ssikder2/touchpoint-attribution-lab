// Drawing functions: each one takes plain data and fills one part of the page.
// All text shown comes from our own data, never from user input.
import { CHANNELS } from "./data.js";
import { RULES, getRule, sharesForTouches } from "./rules.js";
import { totalCreditByChannel, compareRules, summarizeJourneys, percentOf } from "./totals.js";

// One color per channel, used for bars and journey chips.
const CHANNEL_COLORS = {
  "Paid Search": "#2f6f8f",
  "Social Ads": "#7d5bb5",
  "Email": "#c9822b",
  "Display": "#3f8f5e",
  "Organic": "#5a7d2a",
  "Referral": "#b0506a",
};

const moneyFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = (value) => moneyFormat.format(value);
const percent = (value) => `${value.toFixed(1)}%`;
const signed = (text, value) => (value > 0.005 ? "+" : "") + text;

// Tag for coloring gains and losses in the diff table.
function changeClass(value) {
  if (value > 0.005) return "gain";
  if (value < -0.005) return "loss";
  return "flat";
}

// Fill the rule radio buttons and the two compare dropdowns from RULES.
export function fillRuleControls(state) {
  document.getElementById("rule-buttons").innerHTML = RULES.map(
    (rule) => `
    <label class="segment">
      <input type="radio" name="rule" value="${rule.id}" ${rule.id === state.ruleId ? "checked" : ""}>
      <span>${rule.label}</span>
    </label>`
  ).join("");

  for (const [selectId, selected] of [["compare-a", state.compareA], ["compare-b", state.compareB]]) {
    document.getElementById(selectId).innerHTML = RULES.map(
      (rule) => `<option value="${rule.id}" ${rule.id === selected ? "selected" : ""}>${rule.label}</option>`
    ).join("");
  }
}

export function renderStats(journeys) {
  const summary = summarizeJourneys(journeys);
  const cards = [
    ["Sales", summary.count],
    ["Revenue", money(summary.revenue)],
    ["Average order", money(summary.averageOrder)],
    ["Touches per sale", summary.averageTouches.toFixed(1)],
    ["Touches dropped", summary.droppedTouches],
    ["Sales with no touch", summary.salesWithoutTouches],
  ];
  document.getElementById("stats").innerHTML = cards
    .map(([label, value]) => `<div class="stat"><span class="stat-value">${value}</span><span class="stat-label">${label}</span></div>`)
    .join("");
}

export function renderCredit(journeys, ruleId) {
  const rule = getRule(ruleId);
  const totals = totalCreditByChannel(journeys, ruleId);
  const largest = Math.max(...CHANNELS.map((channel) => totals.byChannel[channel]), 1);

  document.getElementById("rule-name").textContent = rule.label;
  document.getElementById("rule-description").textContent = rule.description;

  document.getElementById("chart").innerHTML = CHANNELS.map((channel) => {
    const dollars = totals.byChannel[channel];
    const width = percentOf(dollars, largest);
    return `
      <div class="bar-row">
        <span class="bar-label">${channel}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${width}%;background:${CHANNEL_COLORS[channel]}"></div></div>
        <span class="bar-value">${money(dollars)}</span>
        <span class="bar-share">${percent(percentOf(dollars, totals.attributed))}</span>
      </div>`;
  }).join("");

  const note = document.getElementById("unattributed-note");
  note.textContent = totals.unattributed > 0
    ? `${money(totals.unattributed)} of sales had no touch inside the window and is left unattributed.`
    : "Every sale had at least one touch inside the window.";
}

export function renderDiff(journeys, ruleA, ruleB) {
  const labelA = getRule(ruleA).label;
  const labelB = getRule(ruleB).label;
  const rows = compareRules(journeys, ruleA, ruleB);
  // Round tiny leftovers from division to zero so we never show "-0.0".
  for (const row of rows) {
    if (Math.abs(row.dollarChange) < 0.005) row.dollarChange = 0;
    if (Math.abs(row.shareChange) < 0.05) row.shareChange = 0;
  }

  document.getElementById("diff-table").innerHTML = `
    <thead><tr>
      <th>Channel</th><th>${labelA}</th><th>${labelB}</th><th>Change</th>
      <th>Share A</th><th>Share B</th><th>Change (pts)</th>
    </tr></thead>
    <tbody>${rows.map((row) => `
      <tr>
        <td><span class="dot" style="background:${CHANNEL_COLORS[row.channel]}"></span>${row.channel}</td>
        <td>${money(row.dollarsA)}</td>
        <td>${money(row.dollarsB)}</td>
        <td class="${changeClass(row.dollarChange)}">${signed(money(row.dollarChange), row.dollarChange)}</td>
        <td>${percent(row.shareA)}</td>
        <td>${percent(row.shareB)}</td>
        <td class="${changeClass(row.shareChange)}">${signed(row.shareChange.toFixed(1), row.shareChange)}</td>
      </tr>`).join("")}
    </tbody>`;
}

// Show each journey as a row of chips. Kept touches show their share
// under the current rule; dropped touches are crossed out.
export function renderJourneys(journeys, ruleId) {
  document.getElementById("journey-list").innerHTML = journeys.map((journey) => {
    const shares = sharesForTouches(ruleId, journey.touches.length);
    const droppedChips = journey.dropped.map((touch) =>
      `<span class="chip dropped" title="Day ${touch.day}: outside the window">${touch.channel}</span>`);
    const keptChips = journey.touches.map((touch, index) =>
      `<span class="chip" title="Day ${touch.day}" style="border-color:${CHANNEL_COLORS[touch.channel]}">
        ${touch.channel} <b>${percent(shares[index] * 100)}</b></span>`);
    return `
      <div class="journey">
        <span class="journey-id">${journey.customerId}</span>
        <div class="journey-chips">${[...droppedChips, ...keptChips].join("<span class=\"arrow\">›</span>")}</div>
        <span class="journey-sale">${money(journey.revenue)} <small>day ${journey.purchaseDay}</small></span>
      </div>`;
  }).join("");
}
