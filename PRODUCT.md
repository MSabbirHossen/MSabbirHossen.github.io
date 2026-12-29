# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: technical recruiters and hiring managers.** They are screening a junior candidate quickly, often with several tabs open. Their job is to decide whether Md. Sabbir Hossen is worth a conversation for a remote role, internship, or junior full-stack, frontend, or backend position. They need to see within seconds: what he builds, proof that it is real, where he is and whether he is available, and how to reach him.

**Secondary: software engineers and tech leads.** They are asked to judge technical depth. They read case studies, architecture notes, and public repositories.

**Tertiary: AI agents and crawlers.** They read the generated `/llms.txt`, the sitemap, and the structured metadata. These are served by build output, not by visual design.

## Product Purpose

A personal developer portfolio that turns a visitor's evaluation into a direct conversation. It presents a Junior MERN Stack Developer and Computer Science undergraduate at the Islamic University of Madinah through shipped, verifiable full-stack work, his credentials, and his community leadership.

**Success = the visitor starts a WhatsApp conversation**, through the contact form, the `/developer` note generator, or a pre-filled hiring note on `/recruiter`. Downloading the CV and opening a case study are supporting steps toward that action, not the goal.

## Positioning

The work is production software, not templates: three flagship full-stack systems (Report BD, ETA LMS, Life OS) with live deployments, public repositories, and written case studies. They cover monorepo architecture, optimistic concurrency, Zod validation boundaries, audit logging, and trilingual i18n. The candidate is trilingual in practice (Bengali native, English fluent, Arabic conversational) and the portfolio itself ships in English, Arabic (right-to-left), and Bengali. He also has documented mentorship impact (a 10,000+ member scholarship community; ~350 applicants guided, 51 selected, 15 visas in 2026). Few junior portfolios can truthfully claim all of these together.

## Operating Context

- Visitors arrive from the CV, LinkedIn, GitHub, or a direct link. Recruiters often go straight to `/recruiter`.
- Evaluation tools around the site: the resume PDF, GitHub profile and repos, live demos on Vercel/Firebase, WhatsApp.
- Hosted as a static SPA on GitHub Pages; deployed by GitHub Actions. GitHub stats are refreshed by a scheduled workflow into `public/stats.json`, not fetched live.

## Capabilities and Constraints

- Routes: `/` (home sections), `/projects`, `/projects/:slug` case studies, `/experience`, `/education`, `/certifications`, `/developer` (WhatsApp note generator), `/recruiter` (candidate dossier), `/guide`, 404.
- Content source of truth is `src/data/` (split modules, unified in `src/data/index.js`); UI strings live in `src/i18n/locales/{en,ar,bn}`. Nothing user-facing is hardcoded.
- **Trilingual with full RTL is binding:** every surface must work in English, Arabic (`dir="rtl"`, mirrored layout, Noto Kufi Arabic) and Bengali (Anek Bangla).
- **The Portfolio Guide (prepared answers, Ctrl/Cmd + K) and the 8-step guided tour (`?tour=true`) are core features** and must be kept.
- Dark, light, and system themes must all work.
- Contact goes directly to WhatsApp; no third-party mailer dependency in the contact flow.
- Client-side only; no backend owned by this repo.

## Evidence on Hand

- Resume: `public/resume/Md_Sabbir_Hossen_Resume.pdf`
- Production screenshots: `public/screenshots/` (Report BD, ETA dashboard, Life OS dashboard, and others)
- Case-study data per project in `src/data/projects/`, with live demo and repo links
- 5 certifications with credential IDs (Programming Hero, Udemy) in `src/data/certifications/`
- Education record (Islamic University of Madinah) and community mentorship figures in `src/data/`
- GitHub metrics in `public/stats.json`
- **Absent, do not fabricate:** testimonials, employer references, paid-client work, company logos, salary or rate figures.

## Product Principles

1. **Every claim is verifiable.** A metric, credential, or project statement must link to its proof (live demo, repo, credential ID, case study). Never add a claim that has no proof behind it.
2. **Recruiter speed first.** The answers to "who, what stack, real or not, available, how to reach" must be findable in seconds on any entry route.
3. **Every path leads to a conversation.** Each surface should have a clear, low-friction path to WhatsApp.
4. **Depth on demand.** Engineering detail is there for those who want it (case studies, architecture, repos), but it doesn't block the quick scan.
5. **Equal in every language.** Arabic and Bengali visitors get the same quality and completeness as English ones.

## Accessibility & Inclusion

- `prefers-reduced-motion` is respected across Framer Motion animations.
- Keyboard-operable modals (guided tour supports Escape and arrow keys).
- RTL and non-Latin scripts are core needs, not afterthoughts.
- Aim for WCAG 2.1 AA contrast in both light and dark themes.
