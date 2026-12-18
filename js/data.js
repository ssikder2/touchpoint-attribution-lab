// Sample data for a made-up online design-tools store.
// Nothing here is real: customers, channels and amounts are invented.

// The marketing channels the app knows about, in display order.
export const CHANNELS = ["Paid Search", "Social Ads", "Email", "Display", "Organic", "Referral"];

// A raw event log, like rows from a database table.
// Each row is [customerId, day, channel] for a marketing touch,
// or [customerId, day, "PURCHASE", amountInDollars] for the sale.
// "day" counts days from the start of a 30-day period (1 to 30).
// Rows are written one customer per line so they are easy to read,
// but the journey builder does not rely on that: it groups and sorts on its own.
export const SAMPLE_EVENTS = [
  ["C01", 2, "Display"], ["C01", 9, "Paid Search"], ["C01", 14, "Email"], ["C01", 16, "PURCHASE", 84],
  ["C02", 11, "Organic"], ["C02", 5, "Social Ads"], ["C02", 12, "PURCHASE", 45],
  ["C03", 20, "Paid Search"], ["C03", 21, "PURCHASE", 129],
  ["C04", 3, "Email"], ["C04", 18, "Social Ads"], ["C04", 24, "Email"], ["C04", 26, "Paid Search"], ["C04", 27, "PURCHASE", 210],
  ["C05", 10, "Referral"], ["C05", 13, "PURCHASE", 60],
  ["C06", 1, "Display"], ["C06", 6, "Display"], ["C06", 15, "Organic"], ["C06", 22, "Email"], ["C06", 23, "PURCHASE", 175],
  ["C07", 19, "Paid Search"], ["C07", 12, "Social Ads"], ["C07", 20, "PURCHASE", 95],
  ["C08", 4, "Organic"], ["C08", 8, "Email"], ["C08", 9, "PURCHASE", 38],
  ["C09", 7, "Paid Search"], ["C09", 14, "Social Ads"], ["C09", 25, "Referral"], ["C09", 29, "PURCHASE", 260],
  ["C10", 16, "Email"], ["C10", 21, "Email"], ["C10", 22, "PURCHASE", 72],
  ["C11", 3, "Display"], ["C11", 9, "Social Ads"], ["C11", 17, "Paid Search"], ["C11", 18, "PURCHASE", 148],
  ["C12", 22, "Organic"], ["C12", 24, "PURCHASE", 55],
  ["C13", 2, "Social Ads"], ["C13", 11, "Email"], ["C13", 19, "Email"], ["C13", 20, "PURCHASE", 99],
  ["C14", 6, "Referral"], ["C14", 13, "Paid Search"], ["C14", 14, "PURCHASE", 185],
  ["C15", 8, "Display"], ["C15", 20, "Organic"], ["C15", 28, "Paid Search"], ["C15", 30, "PURCHASE", 240],
  ["C16", 15, "Social Ads"], ["C16", 17, "PURCHASE", 29],
  ["C17", 1, "Paid Search"], ["C17", 5, "Email"], ["C17", 12, "Organic"], ["C17", 26, "Email"], ["C17", 28, "PURCHASE", 300],
  ["C18", 10, "Display"], ["C18", 16, "Social Ads"], ["C18", 18, "PURCHASE", 64],
  ["C19", 9, "Email"], ["C19", 10, "Paid Search"], ["C19", 11, "PURCHASE", 118],
  ["C20", 3, "Organic"], ["C20", 21, "Referral"], ["C20", 23, "PURCHASE", 156],
  ["C21", 4, "Social Ads"], ["C21", 7, "Display"], ["C21", 13, "Social Ads"], ["C21", 15, "Email"], ["C21", 16, "PURCHASE", 88],
  ["C22", 24, "Paid Search"], ["C22", 27, "Email"], ["C22", 28, "PURCHASE", 134],
  ["C23", 5, "Display"], ["C23", 19, "PURCHASE", 42],
  ["C24", 11, "Referral"], ["C24", 14, "Organic"], ["C24", 17, "Paid Search"], ["C24", 18, "PURCHASE", 199],
  ["C25", 1, "Social Ads"], ["C25", 9, "Social Ads"], ["C25", 22, "Email"], ["C25", 25, "PURCHASE", 77],
  ["C26", 6, "Email"], ["C26", 7, "PURCHASE", 25],
  ["C27", 12, "Display"], ["C27", 18, "Paid Search"], ["C27", 20, "Referral"], ["C27", 21, "PURCHASE", 275],
  ["C28", 8, "Organic"], ["C28", 16, "Organic"], ["C28", 23, "Email"], ["C28", 24, "PURCHASE", 66],
  ["C29", 3, "Paid Search"], ["C29", 14, "Display"], ["C29", 26, "Social Ads"], ["C29", 27, "PURCHASE", 112],
  ["C30", 19, "Social Ads"], ["C30", 22, "Paid Search"], ["C30", 25, "Email"], ["C30", 26, "PURCHASE", 143],
  ["C31", 2, "Referral"], ["C31", 13, "Email"], ["C31", 15, "PURCHASE", 51],
  ["C32", 9, "Display"], ["C32", 17, "Display"], ["C32", 21, "Paid Search"], ["C32", 22, "PURCHASE", 230],
  ["C33", 18, "Email"], ["C33", 20, "Organic"], ["C33", 21, "PURCHASE", 36],
  ["C34", 6, "Social Ads"], ["C34", 12, "Paid Search"], ["C34", 27, "Email"], ["C34", 29, "PURCHASE", 165],
  ["C35", 25, "Organic"], ["C35", 26, "Paid Search"], ["C35", 27, "PURCHASE", 92],
  ["C36", 4, "Display"], ["C36", 10, "Social Ads"], ["C36", 19, "Organic"], ["C36", 23, "Referral"], ["C36", 24, "PURCHASE", 288],
  ["C37", 14, "Paid Search"], ["C37", 15, "PURCHASE", 58],
  ["C38", 1, "Email"], ["C38", 20, "Social Ads"], ["C38", 28, "Email"], ["C38", 30, "PURCHASE", 124],
  ["C39", 7, "Social Ads"], ["C39", 11, "Display"], ["C39", 12, "PURCHASE", 47],
  ["C40", 5, "Paid Search"], ["C40", 16, "Referral"], ["C40", 24, "Email"], ["C40", 26, "Organic"], ["C40", 27, "PURCHASE", 217],
];
