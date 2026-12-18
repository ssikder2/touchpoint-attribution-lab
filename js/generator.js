// Random sample data for the "Reshuffle" button.
// Produces rows in the same format as SAMPLE_EVENTS in data.js.
import { CHANNELS } from "./data.js";

const PERIOD_DAYS = 30;
const MIN_ORDER = 20;
const MAX_ORDER = 300;

// Some channels tend to open journeys and others tend to close them.
// Repeating a name makes it more likely to be picked. This bias is what
// makes first-touch and last-touch disagree, just like in real data.
const OPENERS = ["Display", "Social Ads", "Social Ads", "Organic", "Paid Search", "Referral"];
const CLOSERS = ["Email", "Email", "Paid Search", "Paid Search", "Organic", "Referral"];

function randomWholeNumber(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function pickOne(list) {
  return list[randomWholeNumber(0, list.length - 1)];
}

export function generateEvents(customerCount = 40) {
  const rows = [];

  for (let n = 1; n <= customerCount; n++) {
    const customerId = "C" + String(n).padStart(2, "0");
    const purchaseDay = randomWholeNumber(5, PERIOD_DAYS);

    // Pick 1 to 5 different days on or before the purchase day.
    const wantedTouches = randomWholeNumber(1, 5);
    const touchDays = new Set();
    while (touchDays.size < wantedTouches) {
      touchDays.add(randomWholeNumber(1, purchaseDay));
    }
    const sortedDays = [...touchDays].sort((a, b) => a - b);

    sortedDays.forEach((day, index) => {
      let channel = pickOne(CHANNELS);
      if (index === 0) channel = pickOne(OPENERS);
      else if (index === sortedDays.length - 1) channel = pickOne(CLOSERS);
      rows.push([customerId, day, channel]);
    });
    rows.push([customerId, purchaseDay, "PURCHASE", randomWholeNumber(MIN_ORDER, MAX_ORDER)]);
  }

  // Order the log by day so customers are mixed together, like a real event stream.
  rows.sort((a, b) => a[1] - b[1]);
  return rows;
}
