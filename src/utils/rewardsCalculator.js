import {
  POINTS_THRESHOLD_HIGH,
  POINTS_THRESHOLD_LOW,
} from "../constants";

/**
 * Calculates reward points for a single transaction amount.
 * - 2 points per dollar over $100
 * - 1 point per dollar between $50 and $100
 * - 0 points for amounts $50 or below
 * @param {number} amount - transaction amount
 * @returns {number} reward points (integer)
 */
export const calculatePoints = (amount) => {
  if (typeof amount !== "number" || isNaN(amount) || amount < 0) return 0;

  let points = 0;

  if (amount > POINTS_THRESHOLD_HIGH) {
    points += Math.floor(amount - POINTS_THRESHOLD_HIGH) * 2;
    points += POINTS_THRESHOLD_HIGH - POINTS_THRESHOLD_LOW; // 50 points for the $50–$100 band
  } else if (amount > POINTS_THRESHOLD_LOW) {
    points += Math.floor(amount - POINTS_THRESHOLD_LOW);
  }

  return points;
};

/**
 * Groups transactions by month/year and computes per-month and total points.
 * @param {Array} transactions - flat array of transaction objects
 * @returns {{ byMonth: Object, total: number }}
 */
export const computeRewards = (transactions) => {
  const byMonth = {};

  transactions.forEach((tx) => {
    const date = new Date(tx.date);
    const year = date.getFullYear();
    const month = date.getMonth() + 1; // 1-indexed
    const key = `${year}-${String(month).padStart(2, "0")}`;

    const pts = calculatePoints(tx.amount);

    if (!byMonth[key]) {
      byMonth[key] = { year, month, points: 0, transactions: [] };
    }
    byMonth[key].points += pts;
    byMonth[key].transactions.push({ ...tx, points: pts });
  });

  const total = Object.values(byMonth).reduce((sum, m) => sum + m.points, 0);

  return { byMonth, total };
};

/**
 * Filters transactions by year and optional month.
 * If month is null, returns all transactions for the year.
 * @param {Array} transactions
 * @param {number} year
 * @param {number|null} month
 * @returns {Array}
 */
export const filterByYearMonth = (transactions, year, month = null) => {
  return transactions.filter((tx) => {
    const date = new Date(tx.date);
    const matchYear = date.getFullYear() === year;
    const matchMonth = month === null || date.getMonth() + 1 === month;
    return matchYear && matchMonth;
  });
};

/**
 * Returns transactions from the last N months (relative to today).
 * @param {Array} transactions
 * @param {number} n - number of months
 * @returns {Array}
 */
export const filterLastNMonths = (transactions, n) => {
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth() - (n - 1), 1);
  return transactions.filter((tx) => new Date(tx.date) >= cutoff);
};
