# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Astro dev server at localhost:4321
npm run build    # Static build to dist/
npm run preview  # Serve the built site
npm run check    # astro check (types + .astro diagnostics)
npm run prettier # Format code with Prettier
```

## Architecture

Static **Astro 7** site, TypeScript strict, plain CSS with custom-property tokens. No UI framework, near-zero client JS. Visual direction: cream/white ground, near-black ink, accent blue `#1D4ED8`, Plus Jakarta Sans body + Instrument Serif italic for hand-written annotations. Site copy is Indonesian; code is English.

```
src/
├── layouts/Base.astro      # html shell, SEO/OG props, header, footer
├── pages/
│   ├── index.astro         # landing (section stubs: hero, karya, layanan, alur, kenalan, faq, kontak)
│   ├── works/index.astro   # works list
│   ├── works/[slug].astro  # work detail (getStaticPaths from works data)
│   ├── cv.astro            # embedded CV PDF
│   ├── perusahaan.astro    # company profile for verifiers (facts from COMPANY in data/contact.ts)
│   └── 404.astro
├── components/
│   ├── WaCta.astro         # WhatsApp CTA button (size hero|compact, hand-drawn outline)
│   └── WaWidget.astro      # floating WhatsApp chat widget (included once in Base)
├── data/
│   ├── works.ts            # works array (newest first), getWorkBySlug/getFeaturedWorks/getWorksByCategory
│   ├── types.ts            # Work type
│   └── contact.ts          # WhatsApp number + prefill, email, LinkedIn (single source)
└── styles/global.css       # tokens (:root, from the approved mocks), reset, shared bits, reduced-motion
public/                     # favicon, CV PDF, images/works/<slug>/*
```

### Conventions

- New works go at the **top** of the `works` array.
- Every WhatsApp link carries `data-track="wa-click"` and `data-track-location="<place>"`; build URLs with `whatsappUrl()` from `src/data/contact.ts`.
- Use tokens from `global.css` instead of literal colors/spacing.
