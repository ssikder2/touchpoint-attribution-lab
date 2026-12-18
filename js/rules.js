// Attribution rules: each rule decides what share of a sale each touch earns.
// Shares are fractions of the sale that always add up to 1 (that is, 100%).

export const RULES = [
  {
    id: "first",
    label: "First touch",
    description: "All of the sale goes to the channel that started the journey.",
  },
  {
    id: "last",
    label: "Last touch",
    description: "All of the sale goes to the channel right before the purchase.",
  },
  {
    id: "linear",
    label: "Even split",
    description: "Every touch in the window gets an equal share of the sale.",
  },
  {
    id: "position",
    label: "40 / 20 / 40",
    description:
      "40% to the first touch, 40% to the last, 20% shared by the touches in between. " +
      "Two touches split 50/50; one touch gets everything.",
  },
];

export function getRule(ruleId) {
  return RULES.find((rule) => rule.id === ruleId);
}

// Return one share per touch, in journey order.
export function sharesForTouches(ruleId, touchCount) {
  if (touchCount === 0) return [];
  const shares = new Array(touchCount).fill(0);
  const lastIndex = touchCount - 1;

  if (ruleId === "first") {
    shares[0] = 1;
  } else if (ruleId === "last") {
    shares[lastIndex] = 1;
  } else if (ruleId === "linear") {
    shares.fill(1 / touchCount);
  } else if (ruleId === "position") {
    if (touchCount === 1) {
      shares[0] = 1;
    } else if (touchCount === 2) {
      shares[0] = 0.5;
      shares[1] = 0.5;
    } else {
      shares[0] = 0.4;
      shares[lastIndex] = 0.4;
      const middleShare = 0.2 / (touchCount - 2);
      for (let i = 1; i < lastIndex; i++) shares[i] = middleShare;
    }
  } else {
    throw new Error(`Unknown rule: ${ruleId}`);
  }
  return shares;
}

// Turn one journey into dollars per channel. A channel that appears
// twice in the same journey collects both of its shares.
export function creditJourney(journey, ruleId) {
  const shares = sharesForTouches(ruleId, journey.touches.length);
  const creditByChannel = {};
  journey.touches.forEach((touch, index) => {
    const dollars = journey.revenue * shares[index];
    creditByChannel[touch.channel] = (creditByChannel[touch.channel] || 0) + dollars;
  });
  return creditByChannel;
}
