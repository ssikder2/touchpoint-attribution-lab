// Entry point: holds the current settings and redraws the page when they change.
import { SAMPLE_EVENTS } from "./data.js";
import { rowsToEvents, buildJourneys } from "./journeys.js";
import { generateEvents } from "./generator.js";
import { fillRuleControls, renderStats, renderCredit, renderDiff, renderJourneys } from "./render.js";

// Everything the visitor can change lives here.
const state = {
  rows: SAMPLE_EVENTS,
  lookbackDays: 30,
  ruleId: "position",
  compareA: "first",
  compareB: "last",
};

// Rebuild journeys from the raw log and redraw every section.
function update() {
  const journeys = buildJourneys(rowsToEvents(state.rows), state.lookbackDays);
  renderStats(journeys);
  renderCredit(journeys, state.ruleId);
  renderDiff(journeys, state.compareA, state.compareB);
  renderJourneys(journeys, state.ruleId);
  document.getElementById("data-source").textContent =
    state.rows === SAMPLE_EVENTS ? "Built-in sample data" : "Random data (reshuffled)";
}

function connectControls() {
  document.getElementById("lookback").addEventListener("change", (event) => {
    state.lookbackDays = Number(event.target.value);
    update();
  });

  document.getElementById("rule-buttons").addEventListener("change", (event) => {
    state.ruleId = event.target.value;
    update();
  });

  document.getElementById("compare-a").addEventListener("change", (event) => {
    state.compareA = event.target.value;
    update();
  });

  document.getElementById("compare-b").addEventListener("change", (event) => {
    state.compareB = event.target.value;
    update();
  });

  document.getElementById("reshuffle").addEventListener("click", () => {
    state.rows = generateEvents(40);
    update();
  });

  document.getElementById("reset").addEventListener("click", () => {
    state.rows = SAMPLE_EVENTS;
    update();
  });
}

fillRuleControls(state);
connectControls();
update();
