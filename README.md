# Target Trading Automation

A separate responsive PWA for **local paper-trading simulation**. It is independent of the original Turabi Trade Automation project and uses its own localStorage key (`targetTradingAutomation_v2`).

## Files
- `index.html` — dashboard and order forms
- `styles.css` — responsive teal/mint UI
- `app.js` — local paper-trading simulator
- `manifest.json`, `sw.js`, `icon.svg` — PWA installation and offline cache
- `logic-tests.js` — Node.js calculation and rule tests

## Included in this build
- Centered app title and teal/white/mint dashboard.
- Simulated watchlist (random illustrative prices; **not live exchange data**).
- BUY/SELL and MIS/CNC paper orders.
- Market orders fill at the current simulated quote; the entry field is read-only for Market orders.
- Limit orders use a user-entered limit price. Unmarketable limits remain in Pending Orders and can be cancelled; when the simulated quote reaches the limit, the paper order fills.
- Exactly two risk modes: `₹ Amount Mode` and `Share Price Mode`.
- Initial SL and T1/T2/T3. At each target the SL moves to that target's price level; T3 does not close the position.
- After T3, Amount Mode trails by ₹10 of additional total-position profit per step (converted by quantity); Share Price Mode trails by 3 price points per step.
- Mirrored BUY and SELL logic, SL-triggered exits, and Manual Close for each open position.
- Daily loss-only limit, saved limit, manual lock/unlock, available-margin estimate, realized/unrealized P&L.
- Searchable order history, date range, 10 rows per page, CSV export.
- Local device persistence and versioned service-worker cache.

## Important limitations
- This build is a **simulation**, not a broker-connected trading terminal. Market prices are randomly simulated and must not be treated as NSE/BSE quotes.
- The English/Hindi button is currently a language-toggle placeholder; full Hindi translation is not yet implemented.
- Margin is a simple notional estimate, not actual MIS/CNC broker margin.
- No Navia, Angel One, NSE, or BSE connection exists. No real orders can be sent. Live data/execution require a secure backend, broker-approved API access, authentication, and applicable compliance checks.
- Test the app on mobile and desktop before relying on its simulation. `node logic-tests.js` runs the core arithmetic/rule checks; it is not a full browser acceptance test.

## Deploy to GitHub Pages
Upload the contents of this folder to the root of a **new** GitHub repository, then enable GitHub Pages from the `main` branch and `/ (root)`. Do not overwrite the separate Turabi Trade Automation repository.

## Run tests
```bash
node --check app.js
node logic-tests.js
```
