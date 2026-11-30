/**
 * All data on the site is FICTIONAL demo data for a concept project.
 * Series are in thousands of USD unless noted. Derived figures live in lib/finance.ts.
 */
export type Currency = "USD" | "EUR" | "GBP";

export const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
export const inflow = [88, 93, 97, 102, 104, 111, 116, 121, 124, 131, 137, 142.9];
export const outflow = [221, 224, 226, 228, 230, 229, 231, 232, 230, 231, 230, 229.3];

export const forecast = {
  months: ["Dec", "Jan", "Feb"],
  inflow: [148, 153, 159],
  outflow: [230, 232, 233],
  spread: [6, 10, 15],
};

/** Fixed demo FX rates to USD. */
export const fx: Record<Exclude<Currency, "USD">, number> = { EUR: 1.08, GBP: 1.27 };

export const accounts: { currency: Currency; name: string; balance: number }[] = [
  { currency: "USD", name: "Operating", balance: 1_000_950 },
  { currency: "EUR", name: "Berlin entity", balance: 148_200 },
  { currency: "GBP", name: "London entity", balance: 96_400 },
];

/** Total cash (USD) at the end of the previous month. */
export const previousCash = 1_231_900;

/** Total cash in $M for the 11 months before the current one. */
export const cashHistory = [1.02, 1.05, 1.08, 1.1, 1.12, 1.15, 1.17, 1.19, 1.2, 1.22, 1.2319];

export const categories = [
  { name: "Payroll", share: 58, color: "var(--color-ember)" },
  { name: "Cloud & tools", share: 13, color: "var(--color-flame)" },
  { name: "Marketing", share: 11, color: "var(--color-amber)" },
  { name: "Office & ops", share: 8, color: "#6B6B75" },
  { name: "Travel", share: 4, color: "#4A4A52" },
  { name: "Other", share: 6, color: "#3A3A42" },
];

export type TxStatus = "Cleared" | "Pending" | "Failed";
export const transactions: { mark: string; name: string; category: string; date: string; amount: number; status: TxStatus }[] = [
  { mark: "NC", name: "Northwind Cloud", category: "Cloud & tools", date: "Nov 28", amount: -12480, status: "Cleared" },
  { mark: "LC", name: "Lumen & Co", category: "Customer payment", date: "Nov 27", amount: 24000, status: "Cleared" },
  { mark: "BA", name: "Bluepeak Ads", category: "Marketing", date: "Nov 26", amount: -8200, status: "Pending" },
  { mark: "QS", name: "Quillstack", category: "Software", date: "Nov 25", amount: -1150, status: "Failed" },
  { mark: "PR", name: "Payroll · November", category: "Payroll", date: "Nov 25", amount: -132600, status: "Cleared" },
  { mark: "TR", name: "Treasury reserve", category: "Interest", date: "Nov 24", amount: 3412, status: "Cleared" },
];

export const goals = [
  { name: "Tax reserve", saved: 180_000, target: 240_000 },
  { name: "Hiring fund", saved: 95_000, target: 150_000 },
];

export const investments = {
  total: 420_000,
  holdings: [
    { name: "Treasury bills", share: 55, color: "var(--color-ember)" },
    { name: "Money market", share: 30, color: "var(--color-amber)" },
    { name: "Index fund", share: 15, color: "#6B6B75" },
  ],
};

export type Plan = { name: string; blurb: string; monthly: number; popular?: boolean; features: string[]; cta: string };
export const plans: Plan[] = [
  { name: "Starter", blurb: "For founders getting their numbers in one place.", monthly: 0, features: ["1 company, 2 connected accounts", "12 months of history", "Cash, burn and runway", "Weekly email digest"], cta: "Start free" },
  { name: "Growth", blurb: "For teams that plan ahead every week.", monthly: 29, popular: true, features: ["Unlimited accounts and cards", "3-month forecast range", "Savings goals and smart alerts", "3 seats for your team", "CSV export"], cta: "Start 14-day trial" },
  { name: "Scale", blurb: "For multi-entity, multi-currency companies.", monthly: 79, features: ["Everything in Growth", "USD, EUR and GBP consolidation", "Investment insights", "Scenario modelling", "10 seats and priority support"], cta: "Start 14-day trial" },
];
export const YEARLY_DISCOUNT = 0.2;

export const faqs: [string, string][] = [
  ["Is FINTRIXITY a real product?", "No. FINTRIXITY is a design and front-end concept by bader.salis. It does not connect to banks, move money or store data, and every company, figure and price on this page is fictional."],
  ["How is runway calculated?", "Runway is your total cash balance across currencies divided by the latest month’s net burn (outflow minus inflow). In the demo that is about 14.9 months."],
  ["Which currencies are supported?", "The concept consolidates USD, EUR and GBP into one balance using fixed demo exchange rates, shown next to each account."],
  ["Is there a free plan or trial?", "Starter is free. Growth and Scale would include a 14-day trial with no card required."],
  ["Can I switch between monthly and yearly billing?", "Yes. Yearly billing is 20% cheaper, and you could switch at the end of any billing period."],
  ["How would my financial data be protected?", "The concept is designed around read-only connections, so FINTRIXITY could never move money. Access is per seat with roles for owners, finance and viewers."],
  ["Does FINTRIXITY give investment advice?", "No. Insights describe where your cash sits and how it is allocated. They are not financial advice."],
];

export const CONTACT_EMAIL = "awesomebss39@gmail.com";
export const BEHANCE_URL = "https://www.behance.net/theawesomebss";
export const SITE_URL = "https://badersalis.github.io/fintrixity-website";
