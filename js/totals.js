// Totals and comparisons across all journeys.
import { CHANNELS } from "./data.js";
import { creditJourney } from "./rules.js";

// Percentage of a whole, safe when the whole is zero.
export function percentOf(part, whole) {
  return whole === 0 ? 0 : (part / whole) * 100;
}

// Add up every journey's credit by channel (like SUM ... GROUP BY channel).
// Sales with no touch inside the window are counted as "unattributed".
export function totalCreditByChannel(journeys, ruleId) {
  const byChannel = {};
  for (const channel of CHANNELS) byChannel[channel] = 0;

  let attributed = 0;
  let unattributed = 0;
  for (const journey of journeys) {
    if (journey.touches.length === 0) {
      unattributed += journey.revenue;
      continue;
    }
    const credit = creditJourney(journey, ruleId);
    for (const [channel, dollars] of Object.entries(credit)) {
      byChannel[channel] += dollars;
      attributed += dollars;
    }
  }
  return { byChannel, attributed, unattributed };
}

// Compare two rules channel by channel. "Change" always means going from A to B.
// Rows are sorted so the channels that move the most come first.
export function compareRules(journeys, ruleA, ruleB) {
  const totalsA = totalCreditByChannel(journeys, ruleA);
  const totalsB = totalCreditByChannel(journeys, ruleB);

  const rows = CHANNELS.map((channel) => {
    const dollarsA = totalsA.byChannel[channel];
    const dollarsB = totalsB.byChannel[channel];
    const shareA = percentOf(dollarsA, totalsA.attributed);
    const shareB = percentOf(dollarsB, totalsB.attributed);
    return {
      channel,
      dollarsA,
      dollarsB,
      dollarChange: dollarsB - dollarsA,
      shareA,
      shareB,
      shareChange: shareB - shareA, // in percentage points
    };
  });

  rows.sort((x, y) => Math.abs(y.dollarChange) - Math.abs(x.dollarChange));
  return rows;
}

// Headline numbers for the stats strip.
export function summarizeJourneys(journeys) {
  let revenue = 0;
  let keptTouches = 0;
  let droppedTouches = 0;
  let salesWithoutTouches = 0;

  for (const journey of journeys) {
    revenue += journey.revenue;
    keptTouches += journey.touches.length;
    droppedTouches += journey.dropped.length;
    if (journey.touches.length === 0) salesWithoutTouches += 1;
  }

  const count = journeys.length;
  return {
    count,
    revenue,
    averageOrder: count === 0 ? 0 : revenue / count,
    averageTouches: count === 0 ? 0 : keptTouches / count,
    droppedTouches,
    salesWithoutTouches,
  };
}
