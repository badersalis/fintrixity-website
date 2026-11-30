import { describe, expect, it } from "vitest";
import { kpis, netBurnSeries, runwayMonths, spendTotal, totalCashUsd, yearlyMonthlyPrice } from "./finance";
import { categories, plans } from "@/data/fixture";

describe("finance", () => {
  it("converts all accounts to USD at the demo rates", () => {
    expect(Math.round(totalCashUsd())).toBe(1_283_434);
  });
  it("computes net burn as outflow minus inflow", () => {
    expect(netBurnSeries().at(-1)).toBeCloseTo(86.4, 5);
  });
  it("computes runway as cash / net burn", () => {
    expect(runwayMonths(1_283_434, 86_400)).toBeCloseTo(14.85, 2);
    expect(runwayMonths(100, 0)).toBe(Infinity);
  });
  it("derives KPI deltas consistently", () => {
    const k = kpis();
    expect(k.runway.toFixed(1)).toBe("14.9");
    expect(k.burnDelta).toBeLessThan(0);
    expect(k.mrrDelta.toFixed(1)).toBe("4.3");
    expect(k.runwayDelta.toFixed(1)).toBe("1.6");
  });
  it("prices yearly plans at 20% off, rounded", () => {
    expect(plans.map((p) => yearlyMonthlyPrice(p))).toEqual([0, 23, 63]);
  });
  it("spend categories sum to 100% of November outflow", () => {
    expect(categories.reduce((s, c) => s + c.share, 0)).toBe(100);
    expect(spendTotal()).toBeCloseTo(229_300, 6);
  });
});
