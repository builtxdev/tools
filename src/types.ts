/** Everything the website needs to build a tool's page, share image and structured data. */
export interface ToolMeta {
  /** URL slug: builtx.dev/tools/<slug>. Must match the folder name. */
  slug: string;
  /** Short name for cards and menus. */
  name: string;
  /** Page heading. Use the phrase people actually search for. */
  h1: string;
  /** <title> without the " | BuiltX" suffix. Max 51 characters. */
  title: string;
  /** Meta description, 110–160 characters. */
  description: string;
  /** One line for the tools index card. */
  tagline: string;
  category: 'Business' | 'Money & payroll' | 'Everyday' | 'Developers';
  /** 24×24 stroke icon, SVG path data. */
  icon: string;
  keywords: string[];
  /** schema.org applicationCategory */
  appCategory: 'BusinessApplication' | 'FinanceApplication' | 'UtilitiesApplication' | 'DeveloperApplication';
  /** Who it's for, shown under the heading. */
  audience: string;
  /** One or two sentences under the heading. */
  intro: string;
  /** "How to use" steps. */
  steps: string[];
  /** Explainer sections below the tool. */
  sections: { heading: string; body: string[] }[];
  faq: { q: string; a: string }[];
  /** Tools that depend on rules that change (tax rates, tariffs) must say when and where they were checked. */
  verified?: { date: string; note: string; sources: { name: string; url: string }[] };
  /** Which BuiltX offer to mention under the tool. */
  cta: 'bila' | 'studio';
  added: string;
  updated: string;
  /** Share-image content: a short accent line and a few "label: value" rows that preview a result. */
  og: { accent: string; rows: { label: string; value: string; strong?: boolean }[] };
  /** GitHub usernames of the people who look after this tool. */
  maintainers: string[];
}
