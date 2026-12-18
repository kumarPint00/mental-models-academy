# Mental Models Academy

An interactive, self-paced course with 500 principles across 15 modules. The first 60 lesson IDs are preserved from the original site.

## Learning experience

- 500 lessons: definition, mechanism, two practical examples, application, limitations, animated three-step storyboard, exercise, related ideas and two knowledge checks.
- Search, filters and pagination; module navigation; quizzes with explanations and review of missed questions.
- 250-day learning roadmap (two lessons per day), bookmarks, personal reflection journal, practice checklists and module progress.
- Local-first: no accounts, database, analytics SDK or API keys. Progress is stored in browser localStorage; export/import JSON for backup and migration between browsers or domains. Clearing browser data removes progress.
- Light/dark themes, responsive layout, reduced-motion support and keyboard navigation.

The 500 entries are a curated educational collection, not an authoritative list of all universal scientific laws. Evidence strength varies; selected reading is included in the app. Illustrations and examples are educational, not individual professional advice.

## Development

Requires Node.js 20+ and Python 3 for the optional dev server.

```sh
npm test
npm run build
npm run dev
```

Open http://localhost:8000. Static source lives in `public/`; build creates `dist/`. The original curriculum is in curriculum.js and the ten expansion modules are split by topic. Keep lesson IDs stable for saved backups. Add or revise curriculum carefully; tests validate IDs, names, content fields and related references.

## Deployment

Import this repository into Vercel, with `main` as production. The provided vercel.json sets the build and output directory. No backend service required. Hosting remains subject to the hosting provider's plan terms.
