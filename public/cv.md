---
type: Reference
title: Vlad Sazonau's CV / Resume
description: Resume of Vlad Sazonau, a staff-level product engineer with 9+ years of experience in React, Next.js, TypeScript and Node.js. Builds products end to end, including the design, and ships with coding agents (Claude Code) every day. Founder of EasyInvoicePDF, an open-source invoice generator with 1,100+ GitHub stars.
resource: https://vladsazon.com/vlad-sazon-cv.pdf
tags:
  [
    cv,
    resume,
    software-engineer,
    product-engineer,
    react,
    nextjs,
    typescript,
    full-stack,
    ai,
    claude-code,
    vlad sazonau,
  ]
timestamp: 2026-12-09T00:00:00Z
---

# Vlad Sazonau's CV / Resume

---

**Note:** The formatted PDF version remains canonical at https://vladsazon.com/vlad-sazon-cv.pdf

## About

Product engineer · Full-stack TypeScript · AI-native workflow. Warsaw, Poland.

Staff-level engineer with 9+ years of shipping React and Next.js products, from first prototype to production. I lead frontend teams, and I also build products alone end to end, including the design. I work with coding agents every day: my side project runs on a Claude Code setup I designed, with custom skills, agent code review and self-documenting PRs. Next, I want to build AI products, not only use AI to build them.

## Contact

- Email: [vladsazon27@gmail.com](mailto:vladsazon27@gmail.com)
- Website: [vladsazon.com](https://vladsazon.com)
- GitHub: [github.com/VladSez](https://github.com/VladSez)
- LinkedIn: [linkedin.com/in/vlad-sazonau](https://www.linkedin.com/in/vlad-sazonau/)

## Highlights

- **EasyInvoicePDF**, my open-source invoice generator: 1,100+ GitHub stars, 110+ forks, 2k monthly users and 2k+ invoices downloaded.
- **Agentic engineering on a real product:** since summer 2025, every one of its commits has been written by Claude Code agents. Before that I built it in Cursor with Anthropic's and Cursor's own models. I steer the agents with 10+ custom skills I wrote, including a second agent that reviews my UI changes.
- **Open source:** contributed to zod, Gumroad, cal.com and Flexile, and received bounties.

## Experience

### EasyInvoicePDF — Founder & sole engineer

November 2024 – Present · [github.com/VladSez/easy-invoice-pdf](https://github.com/VladSez/easy-invoice-pdf) · Next.js, TypeScript, Tailwind, react-pdf, Trigger.dev

- Took it from idea to 1,100+ stars: product, design, SEO, analytics and support, all done by me.
- **Design:** designed the whole product without a designer: the editor and its mobile layout, both PDF templates (classic and Stripe-style), and landing pages with animated illustrations. I design first in Claude Artifacts and polish there, then build, test and iterate until it feels right. Every UI change must pass a checklist I wrote that keeps AI-made UI from looking generic.
- Privacy-first: invoices are turned into PDFs entirely in the browser, saved locally and shared as compressed links, so no server ever holds a customer's data.
- Tracked down a font-rendering bug in a dependency (fontkit) that cut the first letters off words in PDFs, patched it, and added a test that fails if the fix ever stops applying.
- Built a scheduled job (Trigger.dev) that renders, emails (Resend) and files a monthly invoice to Google Drive through a token-protected, rate-limited API (Upstash).
- Made the product readable for AI search, with llms.txt and a markdown copy of every page, plus data-driven SEO landing pages.
- Quality: 100+ unit test files, Playwright tests that compare PDFs pixel by pixel across 4 browser setups, Sentry, and 13 PDF languages with 120+ currencies.
- **AI workflow:** wrote the project's agent instructions and custom Claude Code skills for writing PRs with screenshots and demo clips, reviewing UI, and keeping a visual map of every screen current, so agents open and merge PRs to the same standard as I do.

### Ninety Percent of Everything (90POE) — Staff Frontend Engineer

January 2023 – Present · Enterprise platform for the maritime industry · React, Next.js, Apollo, GraphQL, Playwright

- Set frontend architecture and technical direction across a product ecosystem shared by several teams.
- Led and mentored frontend engineers, and set the standards for code quality and review.
- Modernised legacy frontend code to cut tech debt and help teams ship faster.
- Introduced the frontend testing strategy (React Testing Library and Playwright), so releases go out with fewer regressions.

### People-Analytix AG — Senior Full-stack Engineer

March 2022 – January 2023 · Enterprise learning platform · React, Next.js, Apollo, TypeScript, Cypress

- Led a team of 4 frontend engineers; shipped a Next.js admin dashboard and skills-management workflows.
- Moved the codebase to TypeScript and React hooks, added Cypress and component tests, and fixed accessibility across the platform.

### CactusSoft — Senior Full-stack Engineer

January 2021 – November 2021 · Production planning for manufacturing · React, TypeScript, Apollo, Bryntum

- Built interactive scheduling and planning screens for factory planners, from scratch, and mentored new engineers.

### Earlier — Frontend / Full-stack Engineer

November 2016 – January 2021

- **Elinext** (2019–2021): map-based tools for solar installers with Google Maps API, Node.js and MySQL.
- **Humansee Labs** (2018–2019): fast, accessible Gatsby and Contentful website and blog.
- **TechBuro** (2016–2018): consumer education platform in React and Redux with Chart.js visualisations.

## Skills

- **Product:** React, Next.js (App Router), TypeScript, Tailwind CSS, Zod, TanStack Query / SWR, tRPC, react-hook-form
- **Design:** Product and UI design, prototyping in Claude Artifacts, Figma (basic), design systems (shadcn/ui, Ant Design, Material UI), responsive and mobile layouts, print and PDF layout, motion, accessibility
- **Backend:** Node.js, Hono, Cloudflare Workers, Supabase, Prisma / Drizzle, GraphQL / Apollo, Trigger.dev, Upstash, Resend, Vercel, Sentry
- **AI tooling:** Claude Code, Cursor, OpenCode, custom agent skills and project instructions, MCP servers
- **Quality:** Vitest, Jest, React Testing Library, Playwright, Cypress, visual regression, GitHub Actions

## Education & Languages

- Academy of Public Administration — Bachelor's degree in Information Systems Management, 2016–2020
- English: C2

## Links

- [Download CV (PDF)](https://vladsazon.com/vlad-sazon-cv.pdf)
- [Projects](https://vladsazon.com/projects.md)
- [LinkedIn Profile](https://www.linkedin.com/in/vlad-sazonau/)
- [GitHub](https://github.com/VladSez)
- [X / Twitter](https://x.com/vladsazonau)
