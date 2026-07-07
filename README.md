# Muhammet Esat Sağlam — Interactive Résumé

A premium, bilingual (EN/TR) interactive resume website built to replace a PDF CV.
Design language inspired by Apple / Stripe / Linear / Vercel.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS** design system (CSS-variable theming, dark/light)
- **Framer Motion** for scroll reveals, timeline & modal animation
- **lucide-react** icons
- Google Fonts (`Sora` display + `Inter` body) via `next/font`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Add your photo

Drop a square portrait at:

```
public/portrait.jpg
```

The hero automatically uses it; until then it shows an elegant monogram fallback.

## Customize content

All copy lives in two typed, bilingual data files — no JSX editing needed:

- `lib/content.ts` — profile, about, experience, skills, languages, education,
  international, certifications, volunteer, interests
- `lib/projects.ts` — the 7 case studies + the AI-builder tech grid

Each translatable string is a `{ en, tr }` object. Change the text, keep the shape.

## Features

- Bilingual EN/TR toggle (persisted) + dark/light theme (persisted, no flash)
- Animated hero with rotating roles, count-up stats & floating badges
- Expandable experience & education timelines
- Animated language proficiency bars
- Filterable project gallery with full case-study modals
  (problem · solution · architecture · features · challenges · roadmap · metrics)
- "AI Builder" section with technology grid
- SEO: metadata, OpenGraph, JSON-LD `Person` schema, robots.txt
- Accessible, responsive, reduced-motion friendly, print-to-PDF button

## Deploy

Works out of the box on **Vercel** (recommended), Netlify or Render.
Push to a Git repo and import, or run `vercel` from this folder.
