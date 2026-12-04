import { describe, expect, it } from 'vitest';
import { monthlyApit, salary } from './logic';
import { taxYears } from './rates';

const [now, next] = taxYears;

/**
 * IRD Tax Table No. 01 (2025/26), "Summarized Tax Table":
 * up to 150,000 relief; then 6% − 9,000; 18% − 37,000; 24% − 53,500; 30% − 72,500; 36% − 94,000.
 */
const irdTable01 = (pay: number) => {
  if (pay <= 150_000) return 0;
  if (pay <= 233_333) return 0.06 * pay - 9_000;
  if (pay <= 275_000) return 0.18 * pay - 37_000;
  if (pay <= 316_667) return 0.24 * pay - 53_500;
  if (pay <= 358_333) return 0.3 * pay - 72_500;
  return 0.36 * pay - 94_000;
};

describe('2026/27 matches the IRD summarized table', () => {
  it.each([0, 100_000, 150_000, 150_001, 175_000, 200_000, 233_333, 250_000, 275_000, 300_000, 316_667, 340_000, 358_333, 400_000, 750_000, 2_500_000])(
    'pay %i',
    (pay) => {
      expect(monthlyApit(pay, now).tax).toBe(Math.round(irdTable01(pay)));
    },
  );

  it('sweeps every 500 rupees up to 1,000,000 within one rupee', () => {
    for (let pay = 0; pay <= 1_000_000; pay += 500) {
      expect(Math.abs(monthlyApit(pay, now).tax - irdTable01(pay))).toBeLessThanOrEqual(1);
    }
  });
});

describe('2027/28 Budget 2027 proposal', () => {
  it('is tax free up to 162,500 a month', () => {
    expect(monthlyApit(162_500, next).tax).toBe(0);
    expect(monthlyApit(162_600, next).tax).toBe(6);
  });

  it.each([
    // [monthly pay, expected tax] worked by hand from the proposed bands
    [200_000, 2_250],
    [233_333, 4_250],
    [283_333, 10_250],
    [333_333, 19_250],
    [383_333, 31_250],
    [433_333, 46_250],
    [500_000, 70_250],
  ])('pay %i -> %i', (pay, tax) => {
    expect(monthlyApit(pay, next).tax).toBe(tax);
  });

  it('saves LKR 750 to 15,750 a month, as the Budget speech says', () => {
    const saving = (pay: number) => monthlyApit(pay, now).tax - monthlyApit(pay, next).tax;
    expect(saving(200_000)).toBe(750);
    expect(saving(500_000)).toBe(15_750);
    expect(saving(1_000_000)).toBe(15_750);
    for (let pay = 0; pay <= 1_500_000; pay += 1_000) expect(saving(pay)).toBeGreaterThanOrEqual(0);
  });
});

describe('salary', () => {
  it('works out take-home, EPF and employer cost', () => {
    const r = salary({ basic: 250_000, allowances: 50_000, epfOn: 'basic' }, now);
    expect(r.gross).toBe(300_000);
    expect(r.apit).toBe(18_500);
    expect(r.epfEmployee).toBe(20_000);
    expect(r.takeHome).toBe(261_500);
    expect(r.epfEmployer).toBe(30_000);
    expect(r.etf).toBe(7_500);
    expect(r.employerCost).toBe(337_500);
  });

  it('can take EPF on the full salary or not at all', () => {
    expect(salary({ basic: 100_000, allowances: 20_000, epfOn: 'all' }, now).epfEmployee).toBe(9_600);
    const none = salary({ basic: 100_000, allowances: 20_000, epfOn: 'none' }, now);
    expect(none.epfEmployee).toBe(0);
    expect(none.takeHome).toBe(120_000);
  });

  it('treats blank or negative input as zero', () => {
    const r = salary({ basic: NaN, allowances: -5, epfOn: 'basic' }, now);
    expect(r.gross).toBe(0);
    expect(r.takeHome).toBe(0);
  });

  it('shows the band breakdown that adds up to the tax', () => {
    const r = salary({ basic: 400_000, allowances: 0, epfOn: 'basic' }, now);
    expect(r.lines.map((l) => l.rate)).toEqual([0.06, 0.18, 0.24, 0.3, 0.36]);
    expect(Math.round(r.lines.reduce((s, l) => s + l.tax, 0))).toBe(r.apit);
  });
});
