// Every tool, in the order they appear on builtx.dev/tools. Metadata only, so it can be used anywhere
// (pages, share images, sitemaps) without loading any tool's UI code.
import type { ToolMeta } from './types';
import { meta as whatsappOrderLink } from './tools/whatsapp-order-link/meta';
import { meta as salaryCalculator } from './tools/salary-calculator/meta';

export type { ToolMeta };
export const tools: ToolMeta[] = [whatsappOrderLink, salaryCalculator];
export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
