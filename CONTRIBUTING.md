# Contributing

Thanks for helping. These tools are used by shop owners, employees, students and developers, so small improvements reach a lot of people.

## Ways to help

- **Report a wrong number.** Use the "Report a wrong rate or result" issue form and link the official source.
- **Suggest a tool.** Describe the everyday job it would make easier.
- **Fix a bug or improve a tool.** Look for issues labelled `good first issue`.
- **Build a new tool.** Open an issue first so we can agree on scope before you start.

## Ground rules for every tool

1. **Browser only.** No servers, no uploads, no analytics, no third-party scripts. builtx.dev blocks network requests from tool pages, so anything that calls out will break.
2. **Logic is separate and tested.** Calculations go in `logic.ts` with no DOM code, and `logic.test.ts` covers the normal cases, the edge cases and the official examples.
3. **Rules come with sources.** Rates, tariffs and thresholds go in `rates.ts` with links to the official source and a `lastVerified` date.
4. **Small and fast.** Plain TypeScript in an Astro `<script>`, no UI frameworks. Add a dependency only when it does something hard (like QR encoding) and is small and MIT-compatible.
5. **Phone first.** Most people will use these on a phone. Check every screen at 360px wide.
6. **Plain language.** Write for a shop owner, not an accountant or a developer.

## Adding a tool

1. Copy an existing folder in `src/tools/` and rename it to your slug (lowercase, hyphens).
2. Fill in `meta.ts`. The tests check the title and description lengths, and that you've written steps and an FAQ.
3. Write `logic.ts` and `logic.test.ts`, then build the UI in `Tool.astro`.
4. Add the tool to `src/catalog.ts` and `src/components.ts`.
5. Run `npm test` and `npm run build`, and try it in the playground (`npm run dev`).
6. Open a pull request.

Once it's merged, the tool goes live on builtx.dev/tools with its own page, share image and search listing.

## Style

Tools use Tailwind CSS with the BuiltX design tokens (see `playground/styles/playground.css`): `ink` for text, `primary` for actions, `line` for borders and `rounded-[14px]` cards. Match the existing tools.

## Code of conduct

Be kind and constructive. We review every pull request and reply to every issue, but some may take a few days.
