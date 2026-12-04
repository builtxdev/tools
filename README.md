# BuiltX Tools

Free, open-source tools for everyday work, built by [BuiltX](https://builtx.dev) and the community.
Use them at **[builtx.dev/tools](https://builtx.dev/tools)**.

Every tool:

- **Runs entirely in your browser.** No uploads, no accounts, no trackers. The pages aren't allowed to send your data anywhere.
- **Is free** with no limits, trials or paywalls.
- **Gets local details right.** LKR, Sri Lankan tax rules, WhatsApp-first businesses, and Sinhala and Tamil where it matters.

## Tools

| Tool | What it does |
|---|---|
| [WhatsApp order link & QR](https://builtx.dev/tools/whatsapp-order-link) | A tap-to-order link, an order page with your prices, and a printable QR poster. |
| [Salary & APIT calculator](https://builtx.dev/tools/salary-calculator) | Sri Lankan take-home pay after APIT and EPF, with the Budget 2027 proposal side by side. |

Coming next: an LKR quotation and invoice maker, an NIC decoder, and a website cost estimator. [Suggest a tool](https://github.com/builtxdev/tools/issues/new?template=new-tool.yml).

## Run it locally

You need Node.js 24.

```bash
git clone https://github.com/builtxdev/tools.git
cd tools
npm install
npm run dev      # playground at http://localhost:4321
npm test         # unit tests
```

The playground shows each tool on its own. On builtx.dev the same components sit inside the full page, with the explainer, FAQ and share images generated from each tool's `meta.ts`.

## How it's organised

```
src/
  catalog.ts              list of tools (metadata only)
  components.ts           tool UI, keyed by slug
  types.ts                ToolMeta: everything a tool page needs
  lib/                    shared helpers (number formatting, QR codes)
  tools/<slug>/
    meta.ts               name, SEO text, how-to steps, FAQ
    logic.ts              the calculations, no DOM, fully tested
    logic.test.ts
    Tool.astro            the UI (HTML + a small TypeScript script)
    rates.ts              (only for tools that depend on rules that change)
playground/               local preview site
```

## Rates that change

Tax rates, tariffs and similar rules live in a tool's `rates.ts`, with the official sources and a `lastVerified` date. A weekly check opens an issue when a tool hasn't been verified for 90 days. If you spot a wrong figure, [report it with the official source](https://github.com/builtxdev/tools/issues/new?template=wrong-number.yml).

These tools are for estimates and everyday checks. They aren't legal, tax or financial advice.

## Contributing

Contributions are very welcome: new tools, fixes, translations and rate updates. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © BuiltX and contributors.
