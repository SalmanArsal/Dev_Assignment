# RewardsTracker
A React JS application that calculates and displays customer loyalty reward points based on purchase transactions.

# Assignment Summary
A retailer awards points based on each recorded purchase:
2 pointsper  dollar spent over $100 in a transaction
1 point per dollar spent between $50 and $100 in a transaction
0 points for amounts $50 or below

> Example: A $120 purchase = 2×$20 + 1×$50 = 90 points


# Project Setup & Running

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/rewards-app.git
cd rewards-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Running Tests

```bash
npm test
```

Runs all unit tests in watch mode. Press `a` to run all, `q` to quit.

# Production Build

```bash
npm run build
```

---

## Component Details

### `App.js`
Root component. Fetches all transactions via `useTransactions`, derives unique customers with total points, renders two-column layout: customer list on the left, detail panel on the right.

### `customerList.js`
Displays all customers in a sortable table with their total reward points across all time. Supports pagination via `usePagination`. Clicking a row selects the customer.

**Props:**
| Prop | Type | Description |
| `customers` | `Array` | List of `{ customerId, customerName, totalPoints }` |
| `selectedCustomerId` | `string` | Currently active customer ID |
| `onSelectCustomer` | `func` | Callback when a customer row is clicked |

### `customerDetail.js`
Main detail panel for a selected customer. Manages filter state (mode, year, month) and selected month key. Computes filtered rewards via utility functions. Renders `FilterBar`, `MonthlyRewards`, and conditionally `TransactionTable`.

**Props:**
| Prop | Type | Description |
| `customerId` | `string` | Customer ID |
| `customerName` | `string` | Display name |
| `transactions` | `Array` | All transactions for this customer |

### `filterBar.js`
Two-mode filter: "Last 3 Months" button or "Custom" with year (2021–2025) and month (Jan–Dec + All) dropdowns. Defaults to last 3 months on mount.

### `monthlyRewards.js`
Renders one card per month in the filtered range. Shows month label, total points, and transaction count. Clicking a card selects it to drill into transactions. Shows a total bar at the bottom.

### `transactionTable.js`
Paginated table of transactions for the selected month. Shows transaction ID, date, amount, and points earned per transaction.

### `pagination.js`
Generic page navigator. Renders numbered page buttons + prev/next arrows. Hides itself when `totalPages ≤ 1`.

### `loadingSpinner.js` / `errorMessage.js`
Utility display components for async states.

---

## Rewards Calculation Logic

File: `src/utils/rewardsCalculator.js`

```js
calculatePoints(amount):
  if amount > 100:  points = floor(amount - 100) * 2 + 50
  elif amount > 50: points = floor(amount - 50)
  else:             points = 0
```

All functions are pure and independently testable.

---

## Unit Tests

File: `src/utils/rewardsCalculator.test.js`

Positive cases (calculatePoints):
| Input | Expected | Reason |
| `120` | `90` | 2×20 + 1×50 |
| `75` | `25` | 1×25 |
| `150.90` | `150` | Fractional floor: 2×floor(50.9)=100 + 50 |
| `100` | `50` | Exactly at high threshold |
| `50` | `0` | Exactly at low threshold (exclusive) |
| `200` | `250` | 2×100 + 50 |

Negative cases (calculatePoints):
| Input | Expected | Reason |
| `40` | `0` | Below $50 |
| `-50` | `0` | Negative amount |
| `"abc"` | `0` | Non-numeric |
| `null` | `0` | Null guard |
| `NaN` | `0` | NaN guard |
| `0` | `0` | Zero amount |

Additional integration tests cover `computeRewards`, `filterByYearMonth`, and `filterLastNMonths`.

---

## Logging

Uses [pino](https://getpino.io/) browser logger configured in `src/logger/index.js`.

Logs are emitted at these points:
- App initialization (`index.js`)
- Transaction fetch start, success, and error (`apiService.js`)
- State load in `useTransactions`
- Filter changes and customer selection (`customerDetail.js`, `App.js`)
- Month selection events (`customerDetail.js`)

**Usage:**
```js
import logger from "../logger";
logger.info("Message here");
logger.error("Error detail");
```

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework (functional components + hooks) |
| styled-components | Component-scoped CSS styling |
| pino | Structured browser logging |
| prop-types | Runtime prop validation |
| React Testing Library | Unit & integration tests |
| Jest | Test runner (via react-scripts) |


##  Design Decisions

- **No Redux** — state is managed locally with `useState`/`useMemo` and lifted only as needed
- **No TypeScript** — plain JS with PropTypes for type safety as required
- **Mock API** — `apiService.js` uses `fetch()` on a local JSON file with an artificial 600ms delay to simulate network latency, loading state, and error handling
- **Pure utility functions** — all calculation logic is isolated from React, making it fully testable without rendering
- **Zero hardcoded data in components** — all static values (months, years, thresholds, page sizes) live in `src/constants/index.js`
- **Pagination on both lists** — customer list (5/page) and transaction table (5/page) use the shared `usePagination` hook

---

## Screenshots

> Add screenshots here after running the application locally.

1. **Dashboard — customer list with total points**
2. **Customer detail — monthly reward cards (last 3 months)**
3. **Drill-down — transaction table for selected month**
4. **Custom filter — year + month dropdowns**
5. **Unit tests — all passing**

## Vite-specific files
- `vite.config.js` — Vite + Vitest configuration
- `index.html` — Root HTML entry (at project root, not public/)
- `src/main.jsx` — React entry point (replaces src/index.js)
- `src/setupTests.js` — Vitest global setup (@testing-library/jest-dom)
