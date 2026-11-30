import { describe, expect, it } from "vitest";
import { kpiValue, shortK, signedMonths, signedPercent, usd } from "./format";

describe("format", () => {
  it("formats USD with a true minus sign", () => {
    expect(usd(1234567)).toBe("$1,234,567");
    expect(usd(-8200)).toBe("−$8,200");
  });
  it("shortens thousands", () => {
    expect(shortK(180)).toBe("$180k");
    expect(shortK(1500)).toBe("$1.5M");
  });
  it("signs deltas", () => {
    expect(signedPercent(4.25)).toBe("+4.3%");
    expect(signedPercent(-7.1)).toBe("−7.1%");
    expect(signedMonths(1.6)).toBe("+1.6 mo");
  });
  it("formats KPI values", () => {
    expect(kpiValue(14.854, "months")).toBe("14.9 mo");
    expect(kpiValue(86400.4, "usd")).toBe("$86,400");
  });
});
