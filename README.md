# Motrat Binjake

Next.js (App Router) + TypeScript + Tailwind CSS foundation.

## Structure

```
app/                 # routes, layouts, global styles
components/
  ui/                # reusable primitives (Button, Container, Section, Heading)
  layout/            # site chrome (Header, Footer)
  sections/          # page sections composed from UI primitives
lib/                 # shared utilities
constants/           # app-wide constants
public/              # static assets
```

`hooks/` and `types/` are intentional places to grow into — add them when you have real shared hooks or domain types.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

## Design tokens

Defined in `app/globals.css`:

- `--primary` (`#0C1C25`) — main background
- `--secondary` (`#B57158`) — buttons and accents

Use via Tailwind arbitrary values, e.g. `bg-[var(--primary)]`, `bg-[var(--secondary)]`.
