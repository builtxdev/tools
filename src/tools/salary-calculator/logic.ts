import { cents } from '../../lib/format';
import { epf, etf, type TaxYear } from './rates';

export interface BandLine { from: number; to: number; rate: number; taxed: number; tax: number }

/**
 * Monthly APIT for regular pay from a primary employment (IRD Tax Table No. 01).
 * The monthly table is the annual scale divided by 12, so we work from the annual bands.
 * Nothing is deducted first: EPF and other contributions don't reduce taxable pay.
 */
export function monthlyApit(gross: number, year: TaxYear): { tax: number; lines: BandLine[] } {
  const lines: BandLine[] = [];
  let floor = year.relief / 12;
  let tax = 0;
  for (const [width, rate] of year.bands) {
    const top = floor + width / 12;
    if (gross <= floor) break;
    const taxed = Math.min(gross, top) - floor;
    const t = taxed * rate;
    lines.push({ from: floor, to: top, rate, taxed, tax: t });
    tax += t;
    floor = top;
  }
  // The IRD table deducts whole rupees.
  return { tax: Math.round(cents(tax)), lines };
}

export type EpfBase = 'basic' | 'all' | 'none';

export interface SalaryInput {
  basic: number;
  allowances: number;
  epfOn: EpfBase;
}

export interface SalaryResult {
  gross: number;
  epfWages: number;
  apit: number;
  epfEmployee: number;
  takeHome: number;
  epfEmployer: number;
  etf: number;
  employerCost: number;
  lines: BandLine[];
}

export function salary({ basic, allowances, epfOn }: SalaryInput, year: TaxYear): SalaryResult {
  const b = Math.max(0, basic || 0);
  const a = Math.max(0, allowances || 0);
  const gross = b + a;
  const epfWages = epfOn === 'none' ? 0 : epfOn === 'all' ? gross : b;
  const { tax, lines } = monthlyApit(gross, year);
  const epfEmployee = cents(epfWages * epf.employee);
  const epfEmployer = cents(epfWages * epf.employer);
  const etfAmount = cents(epfWages * etf);
  return {
    gross,
    epfWages,
    apit: tax,
    epfEmployee,
    takeHome: cents(gross - tax - epfEmployee),
    epfEmployer,
    etf: etfAmount,
    employerCost: cents(gross + epfEmployer + etfAmount),
    lines,
  };
}
