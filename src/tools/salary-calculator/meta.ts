import type { ToolMeta } from '../../types';
import { lastVerified, sources } from './rates';

export const meta: ToolMeta = {
  slug: 'salary-calculator',
  name: 'Salary & APIT Calculator',
  h1: 'Sri Lanka salary, APIT and EPF calculator',
  title: 'Sri Lanka Salary & APIT Calculator 2026/27',
  description: 'Work out your take-home pay after APIT (PAYE) tax and EPF in Sri Lanka, and see how much more you keep from April 2027 under the Budget 2027 proposal.',
  tagline: 'Take-home pay after APIT and EPF, with the Budget 2027 change side by side.',
  category: 'Money & payroll',
  icon: 'M7 3h10a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 7 3z M8.5 6.5h7v3h-7z M9 13h.01 M12 13h.01 M15 13h.01 M9 16.5h.01 M12 16.5h.01 M15 16.5h.01',
  keywords: ['apit calculator', 'paye tax calculator sri lanka', 'salary calculator sri lanka', 'tax calculator sri lanka 2026', 'budget 2027 tax', 'epf etf calculator', 'take home salary'],
  appCategory: 'FinanceApplication',
  audience: 'For employees checking a payslip or a job offer, and for HR and payroll staff.',
  intro: 'Enter your monthly salary to see the APIT your employer deducts, your 8% EPF and what reaches your bank account. The 2027/28 column shows the Budget 2027 proposal, so you can see what changes from April 2027.',
  steps: [
    'Enter your basic salary and any fixed monthly allowances.',
    'Choose what your employer calculates EPF on. Most use the basic salary.',
    'Compare 2026/27 with the proposed 2027/28 rates, and open the breakdown to see the tax in each band.',
  ],
  sections: [
    {
      heading: 'How APIT works in 2026/27',
      body: [
        'Employers deduct Advance Personal Income Tax (APIT) from each month’s pay using the Inland Revenue Department’s Tax Table No. 01. The first LKR 150,000 a month (LKR 1.8 million a year) is tax free.',
        'Above that, the next LKR 83,333 a month is taxed at 6%, then three bands of LKR 41,667 at 18%, 24% and 30%. Everything above LKR 358,333 a month is taxed at 36%. Each rate applies only to the part of your pay inside its band.',
        'Salary, allowances, overtime and the value of benefits such as a company vehicle all count as pay. EPF is not deducted before the tax is worked out.',
      ],
    },
    {
      heading: 'What Budget 2027 proposes from April 2027',
      body: [
        'The Budget presented on 12 November 2026 proposes raising the tax-free amount to LKR 162,500 a month (LKR 1.95 million a year) and adding a 12% band. The 6% band becomes LKR 70,833 a month, followed by bands of LKR 50,000 at 12%, 18%, 24% and 30%, and 36% above LKR 433,333.',
        'Nobody pays more under the proposal. Monthly savings range from LKR 750 to LKR 15,750. It is still a proposal: it applies only once Parliament passes the amending law, and we will update this page when the IRD publishes the new tables.',
      ],
    },
    {
      heading: 'EPF and ETF',
      body: [
        'You contribute 8% of your EPF wages to the Employees’ Provident Fund, and your employer adds 12%. Your employer also pays 3% to the Employees’ Trust Fund. Only your 8% comes out of your pay; the other 15% is a cost to your employer on top of your salary.',
        'EPF is charged on "total earnings", which usually means the basic salary plus some allowances such as cost of living. Check your payslip to see which amount your employer uses.',
      ],
    },
  ],
  faq: [
    { q: 'Is EPF deducted before APIT?', a: 'No. The IRD’s tables apply to your full employment income without deducting EPF or anything else first.' },
    { q: 'Are the 2027/28 rates final?', a: 'Not yet. They are Budget 2027 proposals that start on 1 April 2027 only if the law is passed. Until then, 2026/27 is what your employer must deduct.' },
    { q: 'Why is my payslip one or two rupees different?', a: 'The IRD table rounds tax in small steps of pay, while this calculator works out the exact amount and rounds to the nearest rupee.' },
    { q: 'Does it cover bonuses, arrears or a second job?', a: 'Not yet. Bonuses and once-off payments use Tax Tables 02 and 03, a secondary employment uses Table 07, and people who join or leave mid-year use Table 05. This calculator covers regular monthly pay from your main job.' },
    { q: 'Does this tool see or store my salary?', a: 'No. It runs entirely in your browser and the page is not allowed to send data anywhere. Your numbers stay on your device.' },
    { q: 'Can I rely on this for payroll?', a: 'Use it to check and estimate. The rates are checked against IRD sources (see the date below), but it is not tax advice. For payroll, follow the IRD’s published tables.' },
  ],
  verified: {
    date: lastVerified,
    note: '2026/27 rates checked against IRD Tax Table No. 01. 2027/28 figures are the Budget 2027 proposal as reported, not yet law.',
    sources,
  },
  cta: 'studio',
  added: '2026-12-05',
  updated: '2026-12-05',
  og: {
    accent: 'APIT, EPF and Budget 2027.',
    rows: [
      { label: 'Monthly salary', value: 'LKR 300,000' },
      { label: 'APIT (2026/27)', value: 'LKR 18,500' },
      { label: 'EPF 8%', value: 'LKR 24,000' },
      { label: 'Take-home', value: 'LKR 257,500', strong: true },
    ],
  },
  maintainers: ['iamteki'],
};
