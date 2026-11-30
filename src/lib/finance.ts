import { accounts, fx, inflow, outflow, previousCash, YEARLY_DISCOUNT, type Plan } from "@/data/fixture";

export const pctChange = (now: number, before: number) => ((now - before) / before) * 100;

/** Total cash across accounts, converted to USD at the demo rates. */
export function totalCashUsd(list = accounts): number {
  return list.reduce((sum, a) => sum + (a.currency === "USD" ? a.balance : a.balance * fx[a.currency]), 0);
}

/** Net burn per month in $k (outflow − inflow). */
export function netBurnSeries(inf = inflow, out = outflow): number[] {
  return out.map((o, i) => +(o - inf[i]).toFixed(3));
}

export function runwayMonths(cashUsd: number, monthlyNetBurnUsd: number): number {
  if (monthlyNetBurnUsd <= 0) return Infinity;
  return cashUsd / monthlyNetBurnUsd;
}

export function yearlyMonthlyPrice(plan: Plan, discount = YEARLY_DISCOUNT): number {
  return Math.round(plan.monthly * (1 - discount));
}

export function kpis() {
  const cash = totalCashUsd();
  const net = netBurnSeries();
  const burn = net[net.length - 1] * 1000;
  const prevBurn = net[net.length - 2] * 1000;
  const runway = runwayMonths(cash, burn);
  const prevRunway = runwayMonths(previousCash, prevBurn);
  const mrr = inflow[inflow.length - 1] * 1000;
  const prevMrr = inflow[inflow.length - 2] * 1000;
  return {
    cash, cashDelta: pctChange(cash, previousCash),
    burn, burnDelta: pctChange(burn, prevBurn),
    runway, runwayDelta: runway - prevRunway,
    mrr, mrrDelta: pctChange(mrr, prevMrr),
    net,
  };
}

export const spendTotal = () => outflow[outflow.length - 1] * 1000;
