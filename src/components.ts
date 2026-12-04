// UI for each tool, keyed by slug. Import this only where the tool is rendered (it pulls in each tool's UI).
import WhatsappOrderLink from './tools/whatsapp-order-link/Tool.astro';
import SalaryCalculator from './tools/salary-calculator/Tool.astro';

export const components = {
  'whatsapp-order-link': WhatsappOrderLink,
  'salary-calculator': SalaryCalculator,
} as const;

/** Extra pages a tool needs. builtx.dev/order shows a shop's order page. */
export { default as OrderPage } from './tools/whatsapp-order-link/OrderPage.astro';
