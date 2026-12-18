// Journey builder: turns a flat event log into one journey per customer.
// It does the same job as a SQL query that groups by customer,
// orders by time and filters with a WHERE clause on the lookback window.

// Convert compact rows into named objects so the rest of the code reads clearly.
export function rowsToEvents(rows) {
  return rows.map(([customerId, day, channelOrPurchase, amount]) => {
    if (channelOrPurchase === "PURCHASE") {
      return { customerId, day, kind: "purchase", amount };
    }
    return { customerId, day, kind: "touch", channel: channelOrPurchase };
  });
}

// Group events into a list per customer (like GROUP BY customer_id).
function groupByCustomer(events) {
  const groups = new Map();
  for (const event of events) {
    if (!groups.has(event.customerId)) groups.set(event.customerId, []);
    groups.get(event.customerId).push(event);
  }
  return groups;
}

// Build journeys. Each journey holds:
//   touches - touches inside the lookback window, oldest first (these get credit)
//   dropped - touches that were too old (or after the sale), shown but not credited
export function buildJourneys(events, lookbackDays) {
  const journeys = [];

  for (const [customerId, customerEvents] of groupByCustomer(events)) {
    const purchase = customerEvents.find((event) => event.kind === "purchase");
    if (!purchase) continue; // no sale means nothing to give credit for

    const touchesInOrder = customerEvents
      .filter((event) => event.kind === "touch")
      .sort((a, b) => a.day - b.day);

    const touches = [];
    const dropped = [];
    for (const touch of touchesInOrder) {
      const daysBeforePurchase = purchase.day - touch.day;
      const insideWindow = daysBeforePurchase >= 0 && daysBeforePurchase <= lookbackDays;
      if (insideWindow) touches.push(touch);
      else dropped.push(touch);
    }

    journeys.push({
      customerId,
      purchaseDay: purchase.day,
      revenue: purchase.amount,
      touches,
      dropped,
    });
  }

  journeys.sort((a, b) => a.customerId.localeCompare(b.customerId));
  return journeys;
}
