/**
 * Sri Lanka APIT (PAYE) and EPF/ETF rates.
 *
 * When these change: update the numbers, set lastVerified, add the official source,
 * and make sure logic.test.ts still matches the IRD's published tax table.
 * A weekly check (scripts/check-rates.mjs) opens an issue when lastVerified is over 90 days old.
 */
export const lastVerified = '2026-12-05';

export interface TaxYear {
  id: string;
  label: string;
  from: string;
  to: string;
  /** 'law' = in force; 'proposal' = announced but not yet enacted */
  status: 'law' | 'proposal';
  /** Annual tax-free personal relief */
  relief: number;
  /** Annual bands after relief: [width, rate]. The last band is unlimited. */
  bands: [number, number][];
  note: string;
}

export const taxYears: TaxYear[] = [
  {
    id: '2026-27',
    label: '2026/27',
    from: '2026-04-01',
    to: '2027-03-31',
    status: 'law',
    relief: 1_800_000,
    bands: [[1_000_000, 0.06], [500_000, 0.18], [500_000, 0.24], [500_000, 0.3], [Infinity, 0.36]],
    note: 'Rates in force since 1 April 2025. The IRD has not issued new tables for 2026/27, so Tax Table No. 01 for 2025/26 still applies.',
  },
  {
    id: '2027-28',
    label: '2027/28',
    from: '2027-04-01',
    to: '2028-03-31',
    status: 'proposal',
    relief: 1_950_000,
    bands: [[850_000, 0.06], [600_000, 0.12], [600_000, 0.18], [600_000, 0.24], [600_000, 0.3], [Infinity, 0.36]],
    note: 'Budget 2027 proposal (12 November 2026). It takes effect from 1 April 2027 only if Parliament passes the amending law, and the IRD then publishes new tables.',
  },
];

/** EPF: Employees' Provident Fund Act No. 15 of 1958. ETF: Employees' Trust Fund Act No. 46 of 1980. */
export const epf = { employee: 0.08, employer: 0.12 };
export const etf = 0.03;

export const sources = [
  { name: 'IRD: APIT Tax Table No. 01 (2025/26)', url: 'https://www.ird.gov.lk/en/publications/APIT_Tax_Tables/2025-2026/Table%20-%201/02.%20APIT_2526_Table_01_Text.pdf' },
  { name: 'IRD: Advance Personal Income Tax', url: 'https://www.ird.gov.lk/en/Type%20of%20Taxes/SitePages/Advance%20Personal%20Income%20Tax%20(APIT).aspx' },
  { name: 'Budget 2027 income tax proposals (Lanka Tax Club summary)', url: 'https://lankataxclub.lk/sri-lanka-budget-2027-income-tax-vat-and-levy-proposals-explained/' },
  { name: "Employees' Provident Fund (Central Bank of Sri Lanka)", url: 'https://www.epf.lk/' },
  { name: "Employees' Trust Fund Board", url: 'https://www.etfb.lk/' },
];
