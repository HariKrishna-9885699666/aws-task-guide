# AWS Task Guide

An interactive, local-first AWS learning workbench built with **Next.js (App Router, static export)**, **strict TypeScript**, and **Tailwind CSS v4**.

**Live demo:** [aws-task-guide.vercel.app](https://aws-task-guide.vercel.app/)

Learn AWS hands-on by completing real cloud tasks step-by-step—with side-by-side **AWS Console** instructions and **AWS CLI** commands (`bash/zsh` + `PowerShell`), auto-filled region/prefix/account placeholders, expected outputs, troubleshooting, **Interview Quick-Recall Cheat Sheets**, and mandatory **Cleanup Checklists**.

---

## Features

- **10 Hands-On AWS Tasks** (auto-discovered & Zod-validated from `content/tasks/*.json`):
  1. Create an S3 bucket, upload a file, and delete it
  2. Create an IAM user with least-privilege access
  3. Verify an email identity in Amazon SES
  4. Create an SQS queue, send and receive a message
  5. Set a billing alarm with CloudWatch & SNS
  6. Deploy a Node.js Lambda function and invoke it
  7. Host a static site on S3 with CloudFront (OAC)
  8. Deploy a static React app to AWS (S3 + CloudFront + SPA Routing + Cache Invalidation)
  9. Deploy a Node.js Backend API to AWS (Docker + ECR + App Runner)
  10. Deploy a Full-Stack App on AWS (React + CloudFront + API Gateway + Lambda + DynamoDB)
- **Interview Prep Mode (`/cheat-sheet/`)**: 30-second elevator pitches, ordered recall steps, key talking points, and interactive **Memory Drill Mode** with independent step and talking-point reveals.
- **Zero Backend / Zero Secrets**: Runs 100% locally in your browser. Progress and settings are saved in versioned `localStorage` with JSON Export/Import backup.
- **Accessible, Responsive UI**: Semantic checklists, native modal dialogs with keyboard focus management, glossary tooltips, visible focus indicators, and keyboard shortcuts (`←`, `→`, `D`) that leave editable controls, code scrolling, and dialogs alone.
- **Resilient Local State**: Loading indicators during restoration/import, validated backups, empty search states, rendering error boundaries, and visible storage/clipboard errors. Failed writes retain changes in memory; export a backup before closing the page.
- **Focused Architecture**: Reusable UI primitives, feature-specific components, separate hooks for state and business logic, typed configuration, and independent settings/progress contexts.

---

## Getting Started

```bash
# 1. Install dependencies
npm ci --registry=https://registry.npmjs.org/

# 2. Run locally in development mode
npm run dev

# 3. Run unit & content schema validation tests
npm test

# 4. Check lint, strict types, and formatting
npm run lint
npm run typecheck
npm run format:check

# 5. Build static production export (outputs to ./out)
npm run build
```

---

## Architecture

- `src/app/`: Thin route entry points, static route generation, root layout, loading and error fallbacks.
- `src/components/ui/`: Shared inputs, filters, progress indicators, disclosures, dialogs, rich text, and feedback states.
- `src/components/layout/`: App providers, responsive navigation, footer, and the creator dialog trigger.
- `src/components/features/`: Catalog, task checklists, instructions, step navigation, interview practice, settings, and author profile.
- `src/hooks/`: Local persistence, task progress, filtering, keyboard navigation, clipboard feedback, interview state, and backup import/export.
- `src/config/`: Application copy, navigation, default settings, storage keys, AWS regions, badge tokens, metadata, and author links.
- `src/data/`: Typed glossary entries.
- `src/lib/`: Zod content/backup validation, command substitution, and build-time task loading.
- `content/tasks/`: Real AWS learning content; no runtime backend or AWS API requests.

Progress and settings keep their existing version 1 storage keys. Invalid imports never replace current progress. Malformed saved progress is reported without overwriting it during restoration. Settings retain their existing normalization rules.

Settings consumers do not rerender for progress-only updates, and catalog cards are memoized against individual task progress. Interview summaries and creator profile content use code splitting. Decorative animation dependencies, gradients, glow shadows, and pointer-tracking effects have been removed.

## UI design

The existing dark theme uses a neutral charcoal palette, a restrained blue accent for links/focus/progress, and semantic warning and error colors. Tailwind's slate tokens map to its zinc palette in `src/app/globals.css`, keeping existing components consistent without introducing custom hex colors.

Catalog tasks use compact rows with native select filters. Task overviews prioritize guided steps and cleanup, with prerequisites and inputs in a desktop side column. Step pages use a numbered navigation rail, side-by-side instructions, and expandable input details. Interview workflows use readable lists, while settings group AWS defaults, learning preferences, and backups. The creator dialog is available from the footer instead of a floating overlay.

Shared controls use consistent sizing, visible keyboard focus, and larger touch targets on mobile. Layouts stack at smaller widths; command blocks retain keyboard-accessible horizontal scrolling. No additional UI libraries or fonts are downloaded.

The workspace `.npmrc` selects the public npm registry. `npm run format` formats application source and tooling configuration. Serve the generated `out/` directory with a static host; `next start` does not support this static-export configuration.

---

## Adding a New Task

Add a new `.json` file inside `content/tasks/` matching the Zod schema in `src/lib/task-schema.ts`. No UI code changes are required—`src/lib/tasks.ts` automatically discovers, validates, and generates routes for every task at build time.

---

## Author

**Hari Krishna Anem** — B.Tech (CSIT), Hyderabad, India

- Portfolio: [harikrishna.is-a-good.dev](https://harikrishna.is-a-good.dev)
- GitHub: [@HariKrishna-9885699666](https://github.com/HariKrishna-9885699666)
- LinkedIn: [in/anemharikrishna](https://linkedin.com/in/anemharikrishna)
- Blog: [hashnode.com/@HariKrishna-9885699666](https://hashnode.com/@HariKrishna-9885699666)
- YouTube: [@SyntaxInFocus](https://www.youtube.com/@SyntaxInFocus)

## License

[MIT](./LICENSE)
