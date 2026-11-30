# Vesta

A private portfolio tracker for mutual funds, fixed deposits, gold, silver and EPF, with AI SIP recommendations from Claude on AWS Bedrock.

**Try it:** open `/demo` (or **Try the demo** on the landing page) to look around a made-up portfolio at live prices, no access code needed. See [Demo](#demo).

## Features

- **Five asset classes, one dashboard**: mutual funds at today's NAV, fixed deposits across their renewal cycles, gold and silver at live prices, and EPF with its contribution history.
- **Overview**: total balance, gain and return across every asset, an allocation donut (current value, invested or returns), and invested-vs-current charts.
- **Mutual funds**: returns, XIRR and status for each fund, grouped by performance; allocation by SIP against Claude's target; a month-by-month investment timeline with SIP revisions.
- **Investment calendar**: a month grid of every SIP instalment and lump sum, FD opened, renewed or maturing, gold and silver purchase, and EPF contribution, each as a chip in its asset's colour, with the month's total put in by asset, a legend, and the SIPs and FD maturities still to come. Jump to any month or year from the month picker. Click a day for each entry in full: the NAV a payment bought at, the units, what it's worth today and its gain; an FD's rate, interest and next cycle; a metal's price per gram then and now; EPF's employee and employer shares. On tablets a day opens in a drawer from the right. On phones the month shows each day's asset icons, a day opens as a sheet from the bottom, and a Week view lists the picked day's entries under a pinned week strip.
- **Add entries from the app**: the **Add entry** button (sidebar, or **+** in the phone bar) opens a sheet for a lumpsum, a new SIP or a SIP's stop, a gold or silver purchase, a new FD or an FD's renewal. Funds, sets and FDs are picked from what you already hold; a new FD works out its maturity date from the term and suggests the interest (to check against the bank's figure), and a renewal starts from the last maturity with all of it. Saving writes `portfolioConfig.json` on the server (no restart needed) and every page counts the entry at once. The demo shows the sheet but can't save.
- **Fund logos**: each fund shows its fund house's logo, or its initials when there is none.
- **Against the Nifty 50**: every SIP instalment and lump sum is replayed into the Nifty 50 on the same day, so each fund shows how far ahead or behind the same money in the index it is: a sortable **vs Nifty** column (XIRR points), and in each fund's details the Nifty 50's XIRR, what the same money would be worth there, and the gap in rupees. The Mutual Funds dashboard sums it up for the whole portfolio.
- **Funds vs Nifty 50 chart** (Performance), in two views that keep the same funds ticked:
  - **Your money**: your actual payments into the ticked funds, as stacked colour bands (one per fund, so the top edge is your total), against the same payments into the Nifty 50 and a dashed line of what went in. A strip under it shows how far ahead (green) or behind (red) you were on each day. Tick one fund, several, or all of them; with none ticked it shows your money as if all of it had gone into the Nifty 50.
  - **Fund price**: each fund's NAV growth from its first payment against the Nifty 50's from the same day (or over 1Y, 3Y, 5Y or Max), with the index level in points. Hovering lists every fund with its NAV, growth and gap to the Nifty 50, ahead above the Nifty 50's row and behind below it.
  - **On phones**: a bar above the chart sums up the day; tap the chart to read a day in a panel under it, or hold and drag to move along it. Scrolling past the chart never opens the panel.
  - **Zoom**: drag across either chart to zoom into those dates; a mini map of the whole chart then appears, whose window can be dragged, resized or clicked to move along. Reset zoom, or double-click the chart, to see it all.
- **AI recommendations**: a revised monthly SIP plan with reasons, plus suggested funds to add (Claude Sonnet on AWS Bedrock).
- **Gold and silver**: holdings grouped into sets, with average buy price per set against the live price, per-gram and overall profit or loss, and how long each holding has been held.
- **Fixed deposits**: every cycle of each deposit, with its principal, rate, progress and status, interest earned and maturity value; search and filter by bank and holder.
- **EPF**: accounts, contributed vs interest, and each account's history of monthly contributions inside its card.
- **Hide amounts**: one switch masks every rupee figure in the app (cards, lists, tooltips, chart axes); percentages stay visible. Remembered on the device.
- **Light and dark themes**: follows the OS until you pick one; the choice is remembered.
- **Value charts**: Gold, Silver, FDs and EPF each show what went in and what it earned as one chart (six styles to switch between), adding up to the current value.
- **PDF reports**: download the whole portfolio from Overview or one asset from its page, with charts (each slice's amount and share, and the total), tables and insights. A masked copy hides every amount and keeps the percentages, so it is safe to share. Reports from the demo are named `vesta-demo-…pdf`.
- **Status rules on hover**: an ⓘ beside the Status column, each Performance group and each status filter option says how a fund is rated (Excellent: XIRR 15% or more; Good: 12–15%; Monitor: under 12% or a SIP 6 months old or less; Underperforming: below 0%).
- **Sortable tables and multi-select filters**: click any column head to sort; filter funds by several categories, statuses or types at once, and deposits by bank and holder.
- **Private by default**: a six-digit access code guards the portfolio; a public landing page sits in front of it.
- **Public demo**: the whole app at `/demo` with a made-up portfolio, live NAVs and metal prices, and no code.
- **Responsive**: a fixed sidebar from 1024px; a menu bar and slide-in drawer on phones and tablets.

## Tech stack

### Frontend
- React 18 and React Router 6, built with Vite
- Tailwind CSS 4, with the light and dark themes as CSS variables
- Recharts for charts, Lucide for icons
- Geist and Geist Mono

The design follows Vercel's design system: hairline cards, mono labels, a dashboard sidebar and in-column scrolling, with table column heads that stay pinned while their rows scroll.

### Backend
- Node.js 18+ and Express
- AWS Bedrock (Claude Sonnet 4) for recommendations
- [MFapi](https://api.mfapi.in/mf) for mutual fund NAVs
- [bullions.co.in](https://bullions.co.in/) for gold (24K) and silver (999) prices
- The Nifty 50 is benchmarked with the UTI Nifty 50 Index Fund (Direct) from MFapi, which counts dividends; its level in points comes from Yahoo Finance (`^NSEI`), kept for 6 hours and saved to disk, and the chart works without it

The server is laid out by job:

```
server/
  server.js        wires the app: CORS, the demo, sign-in, then the routes
  routes/          auth.js (sign-in, the demo, the session check), portfolio.js, recommendations.js,
                   entries.js (the Add sheet's saves)
  services/        the maths for each part of the app: funds, navHistory, fds, metals, epf,
                   timeline, calendar, overview, and recommendations (Bedrock)
  lib/             config loading and saving (configStore.js), dates, XIRR, responses
  lib/sources/     the outside data: mfapi.js (NAVs, with the disk cache), yahoo.js, bullions.js
```

## Prerequisites

- Node.js 18 or higher, and npm
- An AWS account with Bedrock access (only for AI recommendations)

## Installation

```bash
git clone <repository-url>
cd mf-portfolio
npm --prefix server install
npm --prefix client install
```

## Configuration

### 1. Environment

Copy `server/.env.example` to `server/.env` and fill it in:

```env
AUTH_ACCESS_CODE=      # your six-digit code (leading zeroes are fine)
PORT=3002
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
NODE_ENV=development
AWS_REGION=us-east-1   # optional, for recommendations
```

Optional: `NAV_CACHE_DURATION_MS`, `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`, `DEMO_RATE_LIMIT_MAX`, and AWS keys (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`) if you don't use an AWS CLI profile.

The frontend calls the API at `http://localhost:3002` by default. Set `VITE_API_URL` when building or running the client to point it elsewhere.

### 2. Portfolio

Copy the example and replace it with your holdings. `portfolioConfig.json` is git-ignored.

```bash
cp server/portfolioConfig-example.json server/portfolioConfig.json
```

The file has one list per asset, plus the AI settings:

```json
{
  "funds": [
    {
      "id": 1,
      "name": "Nippon India Growth Mid Cap Fund",
      "shortName": "Nippon Growth Mid Cap",
      "category": "Mid Cap",
      "schemeId": "100377",
      "lumpsums": [{ "amount": 2000, "date": "2023-02-13" }],
      "sips": [{ "amount": 2000, "startDate": "2023-04-05", "stopDate": null }],
      "color": "#FFFFD2"
    }
  ],
  "fixedDeposits": [
    {
      "id": 1,
      "name": "Holder Name",
      "bank": "Bank Name",
      "label": "2L - 444 d",
      "principal": 200000,
      "startDate": "2025-01-18",
      "cycles": [
        { "termDays": 444, "rate": 7.25, "maturityDate": "2026-04-07", "interestBank": 18271 }
      ]
    }
  ],
  "gold": [
    { "id": 1, "label": "SGB 2024-I", "set": "SGB 2024", "purchaseDate": "2024-02-05", "quantity": 10, "purchasePrice": 6200 }
  ],
  "silver": [
    { "id": 1, "label": "Silver Coins", "set": "Coins 2023", "purchaseDate": "2023-08-15", "quantity": 500, "purchasePrice": 72 }
  ],
  "epf": [
    {
      "id": 1,
      "label": "Current Employer",
      "startDate": "2021-09-01",
      "monthlyContribution": 3600,
      "employeeContribution": 1800,
      "employerContribution": 1800,
      "contributionHistory": [
        { "from": "2026-09", "employeeContribution": 3000, "employerContribution": 3000 }
      ]
    }
  ],
  "llmConfig": {
    "model": "us.anthropic.claude-sonnet-4-20250514-v1:0",
    "max_tokens": 4000,
    "temperature": 0.3
  }
}
```

You can keep editing this file by hand, or add most entries from the app with **Add entry** (see [Adding entries](#adding-entries)). New funds and EPF changes still go in by hand for now.

**Mutual funds**
- `schemeId`: the scheme code from [MFapi](https://api.mfapi.in/mf). Search for your fund there and copy its code, e.g. HDFC ELSS Tax Saver Growth is `101979`.
- `sips`: `amount`, `startDate` and `stopDate` (YYYY-MM-DD; `null` while active). Add a new entry when the SIP amount changes; each one shows as a revision on the timeline.
- `lumpsums`: `amount` and `date`.
- `color`: the fund's dot colour in lists.

**Fixed deposits**
- `cycles`: one entry per term, renewals included, with `termDays`, `rate` (% p.a.), `maturityDate` and the bank's stated `interestBank`.

**Gold and silver**
- `quantity` in grams and `purchasePrice` per gram.
- `set` groups holdings, e.g. one purchase spread over several days, for the per-set average-price chart.

**EPF**
- `contributionHistory`: each change to the monthly contribution, from the month (YYYY-MM) it applies.

**AI** (`llmConfig`)
- `model`: the Bedrock model ID.
- `max_tokens`, `temperature`: response length and variability.
- The browser reuses a set of recommendations for an hour; **Refresh analysis** on the Recommendations page asks again.

### 3. AWS Bedrock (optional)

Run `aws configure`, or set the AWS keys in `server/.env`, and check that the model in `llmConfig.model` is enabled for your region. Everything except recommendations works without it.

## Running

### Development

```bash
npm --prefix server start   # API on http://localhost:3002 (npm --prefix server run dev reloads on change)
npm --prefix client run dev # app on http://localhost:3000
```

Open http://localhost:3000. Without a session you land on the public page at `/welcome`; **Open your portfolio** goes to `/unlock` for the access code.

### Production

```bash
npm --prefix client run build   # outputs client/dist
```

Serve `client/dist` as a single-page app (every route falls back to `index.html`) and run the API with `NODE_ENV=production`. `server/mf-portfolio.service` is a systemd unit for the API.

## Demo

`/demo` runs the full app against `server/demoConfig.json`, a made-up portfolio committed with the code: invented holders, amounts and dates, but real mutual-fund schemes, so NAVs, gold and silver prices, XIRR and the timeline are all live and computed the same way as yours.

- **No access code.** The client sees `/demo` in the URL and calls `/api/demo/...`; the server rewrites those to the normal routes, reads `demoConfig.json` instead of `portfolioConfig.json`, and skips the session check for them only. Your own routes still need the code.
- **Both sides of the Nifty 50.** Most demo funds are ahead of the Nifty 50 and a silver fund bought in 2026 is behind it, so the comparison shows its red as well as its green.
- **No Bedrock calls.** Recommendations in the demo return `sampleRecommendations` from `demoConfig.json`, so visitors cost nothing.
- **Kept apart.** The demo's XIRR cache and the browser's saved recommendations are keyed separately, and entering or leaving the demo is a full page load, so the two portfolios never mix.
- **Rate limited** to 300 requests per IP every 15 minutes (`DEMO_RATE_LIMIT_MAX`). The login routes are not available under `/api/demo`.
- In the app the sidebar badge reads **Demo**, a note says what is sample and what is live, and **Exit demo** returns to the landing page. PDFs downloaded there are prepared for "Demo portfolio" and named `vesta-demo-…pdf`.

To change the demo portfolio, edit `server/demoConfig.json` (same format as `portfolioConfig.json`, plus `sampleRecommendations`) and restart the API. Locally: start both apps (see [Running](#running)) and open http://localhost:3000/demo.

## Access

- The code is checked by the API only. Never put it in a `VITE_` variable or commit it. Restart the API after changing it.
- A missing or invalid code denies access; it never turns authentication off.
- A session lasts one hour in an HttpOnly cookie and ends when the API restarts. Reloading inside a session keeps you signed in.
- **Lock** (bottom of the sidebar, or in the phone menu) ends the session on the server at once, clears cached data and returns to the landing page.
- Signed in, `/welcome` and `/unlock` go straight to Overview; signed out, every app page goes to `/welcome`.
- Attempts are limited to 10 per IP every 15 minutes.
- It's a shared PIN, not an emailed one-time code.

In production use HTTPS and set `ALLOWED_ORIGINS` to the frontend's origin. Serve the frontend and API from the same site (ideally proxy `/api` under the frontend), since the cookie is `SameSite=Strict`. Behind a reverse proxy, set `TRUST_PROXY` so the per-IP limit sees real client addresses. It defaults to `loopback`, which fits nginx or cloudflared on the same machine. Use a hop count such as `1` or the proxy's address when it runs elsewhere, and `false` when nothing sits in front of the API.

## Using the app

| Page | What it shows |
| --- | --- |
| **Overview** | Total balance, gain and return; each asset's value and share; allocation donut; invested vs current per asset |
| **Calendar** | Every investment on the day it went in, month by month (or week by week on phones); click a day for the details of each |
| **Mutual Funds → Dashboard** | Every fund as a sortable list or a grid, with its fund house's logo, search and multi-select filters (category, status, SIP or lump sum); the portfolio against the Nifty 50 (XIRR and rupees); top performer, funds needing attention, category split |
| **Mutual Funds → Performance** | The funds-vs-Nifty 50 chart (Your money / Fund price, zoomable), then the funds grouped as Excellent, Good, Monitor and Underperforming, as a list or grid, under filters that stay pinned; the ⓘ beside each group gives its rule |
| **Mutual Funds → Allocation** | Monthly SIP by category, current vs Claude's target |
| **Mutual Funds → Recommendations** | Claude's revised SIP plan with reasons, and funds to add (SIP funds only) |
| **Mutual Funds → Timeline** | Monthly SIP and lump-sum investments, SIP commitment over time, every SIP revision |
| **Gold / Silver** | Live price, invested and gain, sets against the live price, every holding with how long it has been held |
| **FDs** | Principal and interest; each deposit's principal, rate and term, progress to maturity and value; open one for its cycles; search and filter by bank and holder |
| **EPF** | Contributed and interest; each account's balance, contributed vs interest, and its contribution history |

### Adding entries

**Add entry** at the top of the sidebar (or **+** in the phone bar) opens a sheet from any page:

| Entry | What it writes |
| --- | --- |
| **Lumpsum** | `{ amount, date }` into the fund's `lumpsums`, kept in date order |
| **New SIP** | `{ amount, startDate, stopDate: null }` into the fund's `sips`; it runs alongside any SIP already running |
| **Stop SIP** | the running SIP's `stopDate` (that month's instalment counts if the date is on or after the 5th) |
| **Gold / Silver** | a holding with the next label and id, in an existing set or a new one |
| **New FD** | a deposit with its first cycle; `maturityDate` is the start date plus the term |
| **Renew FD** | a new cycle starting at the last maturity; `maturityDate` is that date plus the term |

Each save checks the entry (real dates, amounts above zero, no purchases dated in the future, no duplicate labels), then writes the file in one step (a temp file renamed over it, one save at a time) in the same layout as the hand-written file. The file as it was is kept in `server/.config-backups/` (the newest 50, git-ignored); copy one back over `portfolioConfig.json` to undo a save. The server reads the file on every request, so nothing needs a restart.

The foot of the sidebar (or the phone menu) holds the theme switch, **Hide amounts** and **Lock** (**Exit demo** in the demo).

## API

Every route except `/api/health`, `/api/auth/verify` and `/api/auth/logout` needs a session. Every `GET`/`POST` route below except the `auth` ones is also served without a session under `/api/demo/...` (e.g. `/api/demo/portfolio/funds`), against the demo portfolio.

| Method | Route | Returns |
| --- | --- | --- |
| `POST` | `/api/auth/verify` | Checks the access code and starts a session |
| `GET` | `/api/auth/session` | Whether the current session is active |
| `POST` | `/api/auth/logout` | Ends the session and clears the cookie |
| `GET` | `/api/health` | Service health |
| `GET` | `/api/portfolio/overview` | Totals across all assets |
| `GET` | `/api/portfolio/funds` | Mutual funds with NAV, returns, XIRR and the same money in the Nifty 50 |
| `GET` | `/api/portfolio/calendar` | Every dated SIP, lump sum, FD opening, renewal and maturity, metal purchase and EPF contribution, with each one's details and today's value |
| `GET` | `/api/portfolio/nav-history` | NAV history of every fund and the Nifty 50 (weekly, daily for the last 15 months), the Nifty 50's level, and each fund's value against the same payments in the Nifty 50 over time |
| `GET` | `/api/portfolio/complete` | Funds, their totals and fixed deposits in one response (kept for older clients) |
| `GET` | `/api/portfolio/investment-timeline` | Month-by-month investments |
| `GET` | `/api/portfolio/fds` | Fixed deposits and their cycles |
| `GET` | `/api/portfolio/gold` | Gold holdings at the live price |
| `GET` | `/api/portfolio/silver` | Silver holdings at the live price |
| `GET` | `/api/portfolio/epf` | EPF accounts |
| `POST` | `/api/recommendations` | Claude's SIP recommendations |
| `GET` | `/api/entries/options` | What the Add sheet picks from: funds and their running SIPs, metal sets and labels, FDs and their last maturity |
| `POST` | `/api/entries/lumpsum` | Adds `{ fundId, amount, date }` |
| `POST` | `/api/entries/sip` | Adds `{ fundId, amount, startDate }` |
| `POST` | `/api/entries/sip-stop` | Stops `{ fundId, sipIndex, stopDate }` |
| `POST` | `/api/entries/metal` | Adds `{ metal: 'gold' \| 'silver', label, set, purchaseDate, quantity, purchasePrice }` |
| `POST` | `/api/entries/fd` | Adds `{ name, bank, label, principal, startDate, termDays, rate, interestBank }` |
| `POST` | `/api/entries/fd-renewal` | Renews `{ fdId, termDays, rate, interestBank }` |

The `/api/entries` saves answer `400` with a message when the entry doesn't check out, and `403` under `/api/demo`.

## Tests

```bash
npm --prefix server test        # authentication and entry-saving tests (the entry tests use a temporary copy of the example config)
npm --prefix client run build   # frontend build check
```

## Troubleshooting

**Recommendations fail**
- Check that your AWS credentials have Bedrock access and that the model ID is enabled in your region.
- "The security token included in the request is invalid" means the AWS credentials are missing or expired.

**NAV not updating**
- Check the scheme IDs against [MFapi](https://api.mfapi.in/mf) and that the API is reachable.

**Gold or silver shows offline**
- Prices are read from bullions.co.in; if the site is down or changes its layout, the live price can't be parsed.

**Can't sign in**
- Check `AUTH_ACCESS_CODE` in `server/.env` and that the frontend's origin is in `ALLOWED_ORIGINS`.
- After 10 wrong attempts, wait 15 minutes.

**Build errors**
- Reinstall dependencies (`rm -rf node_modules && npm install`) and check you're on Node 18 or newer.

## License

MIT

## Author

Developed by Yashwanth C

---

**Note**: Vesta is for personal tracking and information only. AI-generated recommendations are not financial advice; consult a qualified financial adviser before making investment decisions.
