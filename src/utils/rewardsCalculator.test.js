import { describe, test, expect } from "vitest";
import {
  calculatePoints,
  computeRewards,
  filterByYearMonth,
  filterLastNMonths,
} from "./rewardsCalculator";

// ─── calculatePoints ───────────────────────────────────────────────────────────

describe("calculatePoints", () => {
  // ✅ Positive test cases

  test("POSITIVE: $120 purchase earns 90 points (2×20 + 1×50)", () => {
    expect(calculatePoints(120)).toBe(90);
  });

  test("POSITIVE: $75 purchase earns 25 points (1×25, between $50-$100)", () => {
    expect(calculatePoints(75)).toBe(25);
  });

  test("POSITIVE: fractional amount $150.90 floors correctly to 150 points", () => {
    expect(calculatePoints(150.9)).toBe(150);
  });

  test("POSITIVE: exactly $100 earns 50 points (only the $50–$100 band)", () => {
    expect(calculatePoints(100)).toBe(50);
  });

  test("POSITIVE: exactly $50 earns 0 points (threshold is exclusive)", () => {
    expect(calculatePoints(50)).toBe(0);
  });

  test("POSITIVE: $200 purchase earns 250 points (2×100 + 1×50)", () => {
    expect(calculatePoints(200)).toBe(250);
  });

  // ❌ Negative test cases

  test("NEGATIVE: $40 purchase earns 0 points (below $50 threshold)", () => {
    expect(calculatePoints(40)).toBe(0);
  });

  test("NEGATIVE: negative amount returns 0 points", () => {
    expect(calculatePoints(-50)).toBe(0);
  });

  test("NEGATIVE: non-numeric string returns 0 points", () => {
    expect(calculatePoints("abc")).toBe(0);
  });

  test("NEGATIVE: null input returns 0 points", () => {
    expect(calculatePoints(null)).toBe(0);
  });

  test("NEGATIVE: NaN returns 0 points", () => {
    expect(calculatePoints(NaN)).toBe(0);
  });

  test("NEGATIVE: $0 purchase earns 0 points", () => {
    expect(calculatePoints(0)).toBe(0);
  });
});

// ─── computeRewards ────────────────────────────────────────────────────────────

describe("computeRewards", () => {
  const mockTransactions = [
    { transactionId: "T1", customerId: "C1", amount: 120, date: "2025-01-10" },
    { transactionId: "T2", customerId: "C1", amount: 75, date: "2025-01-20" },
    { transactionId: "T3", customerId: "C1", amount: 200, date: "2025-02-05" },
  ];

  test("groups transactions by month key correctly", () => {
    const { byMonth } = computeRewards(mockTransactions);
    expect(Object.keys(byMonth)).toEqual(
      expect.arrayContaining(["2025-01", "2025-02"])
    );
  });

  test("calculates monthly points correctly", () => {
    const { byMonth } = computeRewards(mockTransactions);
    expect(byMonth["2025-01"].points).toBe(115); // 90 + 25
    expect(byMonth["2025-02"].points).toBe(250);
  });

  test("calculates correct total points across all months", () => {
    const { total } = computeRewards(mockTransactions);
    expect(total).toBe(365);
  });

  test("returns 0 total for empty transactions array", () => {
    const { total, byMonth } = computeRewards([]);
    expect(total).toBe(0);
    expect(Object.keys(byMonth).length).toBe(0);
  });

  test("attaches per-transaction points to each month entry", () => {
    const { byMonth } = computeRewards(mockTransactions);
    const janTxns = byMonth["2025-01"].transactions;
    expect(janTxns).toHaveLength(2);
    expect(janTxns.find((t) => t.transactionId === "T1").points).toBe(90);
    expect(janTxns.find((t) => t.transactionId === "T2").points).toBe(25);
  });
});

// ─── filterByYearMonth ─────────────────────────────────────────────────────────

describe("filterByYearMonth", () => {
  const txns = [
    { transactionId: "A", amount: 80, date: "2025-01-15" },
    { transactionId: "B", amount: 90, date: "2025-02-10" },
    { transactionId: "C", amount: 110, date: "2024-01-20" },
  ];

  test("filters by year and month correctly", () => {
    const result = filterByYearMonth(txns, 2025, 1);
    expect(result).toHaveLength(1);
    expect(result[0].transactionId).toBe("A");
  });

  test("returns all transactions for a year when month is null", () => {
    const result = filterByYearMonth(txns, 2025, null);
    expect(result).toHaveLength(2);
  });

  test("returns empty array when no transactions match", () => {
    const result = filterByYearMonth(txns, 2023, 6);
    expect(result).toHaveLength(0);
  });
});

// ─── filterLastNMonths ─────────────────────────────────────────────────────────

describe("filterLastNMonths", () => {
  const now = new Date();
  const thisYear = now.getFullYear();
  const thisMonth = now.getMonth() + 1;
  const recentDate = `${thisYear}-${String(thisMonth).padStart(2, "0")}-05`;
  const oldDate = "2020-01-10";

  const txns = [
    { transactionId: "X", amount: 60, date: recentDate },
    { transactionId: "Y", amount: 70, date: oldDate },
  ];

  test("includes transactions within the last N months", () => {
    const result = filterLastNMonths(txns, 3);
    expect(result.some((t) => t.transactionId === "X")).toBe(true);
  });

  test("excludes transactions older than N months", () => {
    const result = filterLastNMonths(txns, 3);
    expect(result.some((t) => t.transactionId === "Y")).toBe(false);
  });

  test("returns empty array when all transactions are too old", () => {
    const oldOnly = [{ transactionId: "Z", amount: 50, date: "2019-06-01" }];
    expect(filterLastNMonths(oldOnly, 3)).toHaveLength(0);
  });
});
