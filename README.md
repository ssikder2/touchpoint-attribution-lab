# Touchpoint Ledger

A small browser playground for **rule-based marketing attribution**. It takes customer
journeys (ad clicks, emails, searches and visits that end in a purchase) and splits the
credit for each sale across marketing channels. Switch between first-touch, last-touch,
even-split and 40/20/40 rules and watch each channel's credit change.

Live: https://ssikder2.github.io/touchpoint-attribution-lab/

Inspired by problems in marketing analytics: deciding where to spend a marketing budget
when several channels helped with the same sale. All data is invented for a made-up
online design-tools store.

## What you can do

- **Lookback window:** keep only touches from the last 7, 14 or 30 days before each purchase.
- **Credit rule:** pick first touch, last touch, even split or 40 / 20 / 40, then see a bar chart of dollars and share by channel.
- **Compare two rules:** a table showing how many dollars and percentage points each channel gains or loses going from rule A to rule B, biggest movers first.
- **Journeys:** every customer's path as chips, each labeled with its share of the sale under the current rule. Touches outside the window are crossed out.
- **Reshuffle:** generate 40 new random journeys, or go back to the built-in sample.

## How it works

```
raw event log          journey builder               rule                totals
[customer, day, ...] → group by customer       →  shares per touch  →  sum by channel
                        sort by day                 (add up to 100%)     compare A vs B
                        drop touches outside window
```

1. **Event log** (`js/data.js`): rows like `["C04", 18, "Social Ads"]` and
   `["C04", 27, "PURCHASE", 210]`. Six channels: Paid Search, Social Ads, Email, Display,
   Organic, Referral. 40 customers, orders between $20 and $300, over 30 days.
2. **Journey builder** (`js/journeys.js`): the same steps as a SQL `GROUP BY customer`,
   `ORDER BY day` and a `WHERE` on the window. A touch is kept when
   `0 <= purchaseDay - touchDay <= lookbackDays`.
3. **Rules** (`js/rules.js`): each rule gives every touch a share of the sale:
   - First touch: 100% to the first touch.
   - Last touch: 100% to the last touch.
   - Even split: `1 / number of touches` each.
   - 40 / 20 / 40: 40% first, 40% last, 20% split evenly across the middle touches.
     With two touches it is 50/50, and a single touch gets 100%.

   Credit in dollars = sale amount × share. If a channel shows up twice in one journey,
   it collects both shares.
4. **Totals** (`js/totals.js`): adds up dollars per channel, works out each channel's share of
   all credited revenue, and compares two rules. Sales with no touch left in the window
   are reported as unattributed, not forced onto a channel.
5. **Display** (`js/render.js`, `js/main.js`): `main.js` holds the current settings and
   rebuilds everything on each change; `render.js` turns results into HTML.

`js/generator.js` makes the random data. First touches lean toward Display and Social Ads,
last touches toward Email and Paid Search, so the rules disagree in a realistic way.

## How to run it

Open the live site, or open `index.html` in a browser. There is no build step and nothing
to install, and it makes no network requests.

Some browsers block JavaScript modules on pages opened straight from disk (`file://`).
If the page looks empty, serve the folder locally, e.g. `python3 -m http.server`, then
visit `http://localhost:8000`.

## Design decisions and tradeoffs

- **Plain rules, not a trained model.** Rules are easy to explain and check by hand. The
  tradeoff is that they show how credit is *assigned*, not which channel actually *caused* the sale.
- **Days, not timestamps.** Whole days keep the data readable and the window math to one
  subtraction. Two touches on the same day for the same customer are not generated.
- **Unattributed revenue is shown, not hidden.** Shrinking the window can leave a sale with
  no touches. Spreading that money across channels would quietly skew the totals.
- **Shares are measured against credited revenue**, so rules can be compared fairly
  even when some sales are unattributed.
- **Recompute everything on every change.** With ~150 events this is instant and much
  simpler than updating pieces of state.
- **No libraries.** The bar chart is just styled `div`s, so the whole thing works offline.

## What I'd do next

- A time-decay rule (more credit to touches closer to the purchase).
- Upload a CSV of your own events, with validation and clear error messages.
- Per-channel drill-down: which journeys give a channel most of its credit.
- Conversion paths report: the most common channel sequences and their revenue.
- Unit tests for `sharesForTouches` (shares always add up to 100%) and the journey builder.

## Files

```
index.html        page layout
styles.css        styling, phone and laptop layouts
js/data.js        channels and the sample event log
js/journeys.js    group, sort and filter events into journeys
js/rules.js       the four attribution rules
js/totals.js      totals by channel, rule comparison, summary numbers
js/generator.js   random data for "Reshuffle"
js/render.js      draws the chart, tables and journey list
js/main.js        settings and event wiring
```

## Built with Claude Code

This project was built with [Claude Code](https://claude.com/claude-code), an AI coding
assistant, under the direction of Shams Sikder. It is AI-assisted work.
