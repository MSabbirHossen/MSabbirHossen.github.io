# Md. Sabbir Hossen — Developer Portfolio

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.4-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?logo=githubpages&logoColor=white)](https://sabb1rhossen.github.io/)
[![LLM Context](https://img.shields.io/badge/LLM_Profile-llms.txt-10B981?logo=openai&logoColor=white)](https://sabb1rhossen.github.io/llms.txt)

> **Recruiter-focused, interactive developer portfolio showcasing full-stack MERN engineering, frontend craftsmanship, and production-tested web applications.**

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Preview & Key Links](#-live-preview--key-links)
- [Core Architecture & Highlights](#-core-architecture--highlights)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Repository Structure](#-repository-structure)
- [Internationalization (i18n) Architecture](#-internationalization-i18n-architecture)
- [Featured Projects](#-featured-projects)
- [Getting Started & Local Setup](#-getting-started--local-setup)
- [Environment Configuration](#-environment-configuration)
- [Development Workflow & Scripts](#-development-workflow--scripts)
- [CI/CD & Deployment](#-cicd--deployment)
- [AI Agents & LLM Integration](#-ai-agents--llm-integration)
- [Author & Professional Identity](#-author--professional-identity)
- [License](#-license)

---

## 🧭 Overview

This repository hosts the personal developer portfolio and technical showcase of **Md. Sabbir Hossen**, a **Junior MERN Stack Developer** and undergraduate Computer Science student at the **Islamic University of Madinah**, Saudi Arabia.

Rather than relying on generic landing-page templates or synthetic wireframes, this portfolio is engineered as a high-performance **Single Page Application (SPA)** that presents verifiable, production-ready full-stack software. It communicates engineering depth, defensive security practices, architectural discipline, and community leadership through an accessible, interactive interface.

### Target Audiences

1. **Technical Recruiters & Hiring Managers:** Rapid evaluation of core capabilities via the dedicated [Recruiter Candidate Dossier](https://sabb1rhossen.github.io/recruiter), verified credentials, resume download, and fast-track WhatsApp communication.
2. **Software Engineers & Technical Leads:** Direct access to monorepo architectures, Zod schema validation boundaries, optimistic concurrency mechanisms, and public GitHub codebases.
3. **AI Coding Agents & Web Crawlers:** Direct machine-readable context ingestion via standard [`/llms.txt`](https://sabb1rhossen.github.io/llms.txt).

---

## 🚀 Live Preview & Key Links

- 🌐 **Live Website:** [https://sabb1rhossen.github.io](https://sabb1rhossen.github.io)
- 📋 **Recruiter Dossier:** [https://sabb1rhossen.github.io/recruiter](https://sabb1rhossen.github.io/recruiter)
- 🧭 **Interactive Portfolio Guide:** [https://sabb1rhossen.github.io/guide](https://sabb1rhossen.github.io/guide)
- 🤖 **Machine Context:** [https://sabb1rhossen.github.io/llms.txt](https://sabb1rhossen.github.io/llms.txt)
- 📄 **Verified Resume:** [Download PDF](https://sabb1rhossen.github.io/resume/Md_Sabbir_Hossen_Resume.pdf)

### Production Previews

|                                  Flagship 01: BPS Report                                  |                               Flagship 02: ETA LMS                                |                                   Flagship 03: Life OS                                    |
| :---------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------: |
| <img src="public/screenshots/reportbd-daily-flow.png" alt="BPS Report Flow" width="300"/> | <img src="public/screenshots/eta-dashboard.png" alt="ETA Dashboard" width="300"/> | <img src="public/screenshots/life-os-dashboard.png" alt="Life OS Dashboard" width="300"/> |
|                                 **Monorepo & Reporting**                                  |                                **EdTech Platform**                                |                                      **Personal OS**                                      |

---

## ⚡ Core Architecture & Highlights

- **React 19 & Vite 8:** Sub-second cold starts, Rollup-optimized manual chunk splitting (`react`, `router`, `motion`, `ui`), and minimal bundle weight.
- **Tailwind CSS v4 Design System:** Modern semantic tokens defined via CSS custom variables (`text-primary`, `bg-mist`, `border-line`, `on-navy`), ensuring cohesive dark and light surfaces.
- **Accessible Motion Design:** Framer Motion animations with native `prefers-reduced-motion` handling, custom entrance reveals, and responsive transitions.
- **Zero-Flash Theme Switching:** System-aware theme state (`dark` / `light` / `system`) persisting in `localStorage` with inline script injection to prevent FOUC (flash of unstyled content).
- **Interactive Onboarding Modal:** Centralized 8-stage guided tour modal with step spine, keyboard accessibility (`Escape`, arrow keys), and URL deep-linking support (`?tour=true`).
- **Centralized Multilingual Localization:** Zero-dependency i18n architecture with instant client-side switching, automated browser language detection, English fallback, native Arabic RTL (`dir="rtl"`), and multilingual typography (`Noto Kufi Arabic`, `Anek Bangla`).
- **Direct WhatsApp Communication:** Structured form serialization launching directly into WhatsApp with zero middleman mailer failure points or quota restrictions.

---

## 🌟 Key Features

### 1. Recruiter Fast-Track Dossier (`/recruiter`)

- Executive candidate summary highlighting availability for Junior Full-Stack, Frontend, and Backend roles.
- Core MERN competencies matrix linked directly to active codebases.
- One-click CV download and pre-filled WhatsApp hiring notes.

### 2. Interactive Portfolio Guide (`/guide` & `?tour=true`)

- **8-Step Tour Modal:** Guided overlay walking visitors through flagship projects, skill evidence, credentials, and recruiter tools.
- **Guide Page:** A list of every page, common questions and keyboard shortcuts.
- **Ask the Guide:** A side panel with short prepared answers.

### 3. Flagship Project Case Studies (`/projects/:slug`)

- Detailed architectural write-ups breaking down monorepo structures, technical challenges, lessons learned, and system highlights.
- Direct links to verified public GitHub repositories and live production deployments.

### 4. Interactive Skills & Project Evidence

- Skills grouped into logical domains (Frontend, Backend & Database, Languages & Fundamentals, Tools & Workflow).
- Grounded in production code: selecting or inspecting any skill highlights which active projects implement it.

### 5. Verified Academic & Mentorship Milestones

- B.Sc. in Computer Science & Information record at the Islamic University of Madinah.
- 5 verified technical credentials issued by Programming Hero and Udemy with credential IDs.
- Documented community leadership across a 10,000+ member scholarship applicant network (~350 candidates guided, 51 selected, 15 visas finalized in 2026).

### 6. Developer Hub & WhatsApp Note Generator (`/developer`)

- Interactive note builder allowing visitors to start from a ready message (remote role, internship, freelance project) and launch directly into WhatsApp.

### 7. Comprehensive Multilingual System & Native Arabic RTL (`en` / `ar` / `bn`)

- **Centralized UI Localization:** Zero hardcoded UI strings; all navigational labels, hero copy, metric milestones, skill evidence states, case study tabs, recruiter dossiers, and modal controls are localized across English, Arabic, and Bengali.
- **Native RTL Engine:** Seamless bidirectional switching dynamically toggling `dir="rtl"`, flipping menu and guide panel slide directions, and mirroring layouts.
- **Typography Engine:** `Anek Latin` for English, `Anek Bangla` for Bengali and `Noto Kufi Arabic` for Arabic.
- **Intelligent Detection & Persistence:** Automatically detects browser locale on first visit (`ar`, `bn`, `en`), provides instant UI switcher dropdown in native scripts, and preserves manual preferences independently from Light/Dark/System themes in `localStorage`.

---

## 🛠️ Technology Stack

### Frontend Core & UI

- **Library:** [React 19](https://react.dev/) (`^19.2.7`)
- **Routing:** [React Router 7](https://reactrouter.com/) (`^7.18.0`)
- **Build Tool:** [Vite 8](https://vite.dev/) (`^8.1.0`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`^4.3.2`) with `@tailwindcss/vite`
- **Motion & Animations:** [Framer Motion](https://www.framer.com/motion/) (`^12.42.0`)
- **SEO & Head Management:** [React Helmet Async](https://github.com/staylor/react-helmet-async) (`^3.0.0`)
- **Form Handling:** [React Hook Form](https://react-hook-form.com/) (`^7.80.0`)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (`^5.7.0`)

### Automation & Prebuild

- **Runtime:** Node.js 22 (ESM modules)
- **Prebuild Engine:** `scripts/prebuild.mjs` generating `public/sitemap.xml`, `public/llms.txt`, and `public/robots.txt`
- **Stats Synchronizer:** `scripts/update-stats.js` fetching real-world GitHub metrics via GitHub API into `public/stats.json`

### Code Quality & Standards

- **Linter:** ESLint 9 (Flat Config) with `eslint-plugin-react`, `eslint-plugin-react-hooks`, and `eslint-plugin-prettier`
- **Formatter:** Prettier (`^3.9.3`)
- **Static Analysis:** Oxlint

### Hosting & Infrastructure

- **Platform:** GitHub Pages
- **Continuous Deployment:** GitHub Actions (`.github/workflows/deploy.yml`)
- **Periodic Automation:** GitHub Actions Cron (`.github/workflows/update-github-stats.yml`)

---

## 📁 Repository Structure

```text
Portfolio/
├── .github/
│   └── workflows/
│       ├── deploy.yml                   # Automated GitHub Pages deployment pipeline
│       └── update-github-stats.yml      # Cron workflow updating public/stats.json
├── public/
│   ├── resume/
│   │   └── Md_Sabbir_Hossen_Resume.pdf  # Verified developer resume
│   ├── screenshots/                     # Verified production application screenshots
│   │   ├── reportbd-daily-flow.png
│   │   ├── eta-dashboard.png
│   │   ├── life-os-dashboard.png
│   │   └── ...
│   ├── llms.txt                         # Generated plaintext context file for LLMs
│   ├── robots.txt                       # Search engine crawler rules
│   ├── sitemap.xml                      # Generated 16-route XML sitemap
│   └── stats.json                       # Cached GitHub repository & contribution statistics
├── scripts/
│   ├── prebuild.mjs                     # Pre-build orchestrator (sitemap + llms.txt)
│   ├── generate-sitemap.mjs             # Dynamic sitemap builder
│   ├── generate-llms-txt.mjs            # Standardized llms.txt context builder
│   ├── resolve-src-imports.mjs          # Node loader for extensionless ESM imports
│   └── update-stats.js                  # GitHub API stats updater
├── src/
│   ├── assets/                          # Static branding, banners, and profile images
│   ├── components/                      # Modular UI components
│   │   ├── common/                      # Button, Typography, ChoiceButton, loader
│   │   ├── footer/                      # Global footer
│   │   ├── guide/                       # Portfolio Guide panel and 8-step tour
│   │   ├── home/                        # Homepage hero, work, background, contact
│   │   ├── layout/                      # Header, site menu, language and theme pickers
│   │   ├── page/                        # Shared pieces for inner pages
│   │   ├── project-details/             # Fallback for unknown projects
│   │   ├── projects/                    # Project tile and themed screenshot
│   │   └── skills/                      # Skills picker linked to projects
│   ├── contexts/                        # ThemeContext & PortfolioGuideContext
│   ├── data/                            # Single source of truth for portfolio content
│   │   ├── certifications/              # 5 verified technical credentials
│   │   ├── education/                   # Islamic University of Madinah record
│   │   ├── experience/                  # Timeline entries and community leadership
│   │   ├── personal/                    # Personal info, vision, and contact channels
│   │   ├── projects/                    # Project registry (BPS Report, ETA, Life OS, etc.)
│   │   ├── skills/                      # Technology categorization & evidence mapping
│   │   ├── guideData.js                 # 8-step interactive tour data
│   │   ├── index.js                     # Unified portfolioData export
│   │   └── navigation.js                # Canonical route registry
│   ├── hooks/                           # Custom React hooks (useGuidePanel)
│   ├── i18n/                            # Centralized Multilingual Localization System
│   │   ├── config.js                    # Supported languages, directions, locales, storage config
│   │   ├── languageDetector.js          # Browser language detection & localStorage resolver
│   │   ├── LanguageContext.jsx          # LanguageProvider & useTranslation React hook
│   │   ├── translationUtils.js          # Nested key lookup, template interpolation & fallbacks
│   │   └── locales/                     # Modular translation dictionaries
│   │       ├── en/                      # English dictionary (default & ultimate fallback)
│   │       ├── ar/                      # Arabic dictionary (complete RTL)
│   │       └── bn/                      # Bengali dictionary (complete LTR)
│   ├── layouts/                         # MainLayout shell
│   ├── lib/                             # Utility helpers, motion libraries, and AI helpers
│   ├── pages/                           # Application route views
│   │   ├── Home.jsx                     # Interactive homepage (/)
│   │   ├── Projects.jsx                 # Filterable projects catalog (/projects)
│   │   ├── ProjectDetails.jsx           # Deep case studies (/projects/:slug)
│   │   ├── Experience.jsx               # Career timeline & leadership (/experience)
│   │   ├── Education.jsx                # Academic credentials (/education)
│   │   ├── Certifications.jsx           # 5 verified certificates (/certifications)
│   │   ├── Developer.jsx                # Developer & Community Hub (/developer)
│   │   ├── Recruiter.jsx                # Recruiter candidate dossier (/recruiter)
│   │   ├── Guide.jsx                    # Portfolio Guide (/guide)
│   │   └── NotFound.jsx                 # Accessible 404 page (*)
│   ├── App.jsx                          # Route provider and global modal mounting
│   ├── index.css                        # Tailwind v4 theme tokens and semantic utilities
│   └── main.jsx                         # React 19 root bootstrap
├── .env.example                         # Example environment variables
├── eslint.config.js                     # ESLint flat config
├── package.json                         # Project dependencies and npm scripts
├── vite.config.js                       # Vite 8 build and chunk splitting configuration
└── README.md                            # Comprehensive project documentation
```

---

## 🌐 Internationalization (i18n) Architecture

The portfolio implements a zero-dependency, scalable, and centralized Internationalization (i18n) system designed around React 19 Context and modern browser standards. Every user-facing string across every route, modal, card, and interaction is localized.

### Supported Languages & Scripts

| Code | Language | Native Name | Direction           | Font Family      | Locale Format |
| :--- | :------- | :---------- | :------------------ | :--------------- | :------------ |
| `en` | English  | English     | Left-to-Right (LTR) | Anek Latin       | `en-US`       |
| `ar` | Arabic   | العربية     | Right-to-Left (RTL) | Noto Kufi Arabic | `ar-SA`       |
| `bn` | Bengali  | বাংলা       | Left-to-Right (LTR) | Anek Bangla      | `bn-BD`       |

### Key Capabilities

1. **Intelligent Language Detection:**
   - On the visitor's first visit, `src/i18n/languageDetector.js` analyzes `navigator.languages` and `navigator.language`.
   - Regional variants (`ar-SA`, `ar-EG`, `bn-BD`, `en-US`, `en-GB`) automatically resolve to their primary supported dictionary.
   - If an unsupported language is detected, the portfolio gracefully defaults to English (`en`).
   - Stored preferences in `localStorage` (`portfolio_language`) always take precedence over browser detection.

2. **Native Right-to-Left (RTL) Layout Engine:**
   - Switching to Arabic immediately updates `<html lang="ar" dir="rtl">` and adds the `rtl` class.
   - The site menu and guide panel slide in from the left instead of the right.
   - Directional arrows and chevrons invert automatically.

3. **Multilingual Typography Integration:**
   - Arabic renders in `Noto Kufi Arabic`, Bengali in `Anek Bangla` and English in `Anek Latin`, all from Google Fonts.

4. **Decoupled Theme & Localization Preferences:**
   - Visitors can combine any supported language with Light, Dark, or System mode without interference.
   - All theme tokens remain visually consistent in both RTL and LTR modes.

5. **English Fallback Guarantee:**
   - If any translation key is missing or undefined in a locale dictionary, `translationUtils.js` safely resolves to the English key, preventing blank UI elements or raw key exposures.

---

## 🏆 Featured Projects

### 1. BPS Report — Full-Stack Monorepo Mentorship Platform

- **Role:** Full-Stack Lead Developer · **Order:** `featuredOrder: 1`
- **Overview:** A mobile-first personal reporting and institutional mentorship platform built as an npm workspace monorepo. Features deterministic monthly calculation derivations, optimistic revision locking (HTTP 409 Conflict), supervisor review queues with atomic transitions, two-way threaded mentorship advice, idempotent notification dispatching, immutable administrative audit logs with recursive metadata sanitization, and complete trilingual internationalization (Bengali, English, Arabic RTL).
- **Tech Stack:** TypeScript, React 19, Express 4 API, Node.js, MongoDB Atlas, Firebase Auth, Tailwind CSS, Zod Validation, Vite.
- 🔗 **Case Study:** [/projects/report-bd](https://sabb1rhossen.github.io/projects/report-bd) | 🌐 **Live Demo:** [personalreport-iota.vercel.app](https://personalreport-iota.vercel.app/) | 💻 **Repository:** [github.com/sabb1rhossen/personalreport](https://github.com/sabb1rhossen/personalreport)

---

### 2. Exploratory Training Academy (ETA) — Full-Stack EdTech LMS

- **Role:** Full-Stack Lead Developer · **Order:** `featuredOrder: 2`
- **Overview:** An academic and training operating system consolidating curriculum authoring, interactive examinations with server-authoritative timer expiry, live attendance recording, GPA gradebook publishing with cryptographic publishing locks, guardian monitoring, and pages in English, Bengali and Arabic (RTL).
- **Tech Stack:** TypeScript, Next.js 16, React 19, Node.js, Express, MongoDB Atlas, Firebase Auth, Tailwind CSS v4, Turborepo.
- 🔗 **Case Study:** [/projects/eta-digital-education-platform](https://sabb1rhossen.github.io/projects/eta-digital-education-platform) | 🌐 **Live Demo:** [eta-web-omega.vercel.app](https://eta-web-omega.vercel.app/) | 💻 **Repository:** [github.com/sabb1rhossen/ETA](https://github.com/sabb1rhossen/ETA)

---

### 3. Life OS — Personal Productivity & Habit Operating System

- **Role:** Solo Developer · **Order:** `featuredOrder: 3`
- **Overview:** A production-ready, single-user personal operating system bringing journaling, finance, habit heatmaps, fitness, goals, Islamic tracking (Salah, Quran), study management, and visual analytics into one unified dashboard. Includes date-indexed MongoDB collections for ultra-fast queries and a weekly workout and meal planner, an Android test app, and one-click JSON export for 100% personal data ownership.
- **Tech Stack:** React 19, Vite, Node.js, Express, MongoDB, Mongoose, JWT Auth, Recharts, Tailwind CSS, Capacitor.
- 🔗 **Case Study:** [/projects/life-os](https://sabb1rhossen.github.io/projects/life-os) | 🌐 **Live Demo:** [life-os-lime-pi.vercel.app](https://life-os-lime-pi.vercel.app) | 💻 **Repository:** [github.com/sabb1rhossen/Life-OS](https://github.com/sabb1rhossen/Life-OS)

---

### Additional Notable Projects

| Project                  | Domain                       | Stack                                                         | Links                                                                                                                     |
| :----------------------- | :--------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------ |
| **Madinah Prep**         | Student Checklist            | TypeScript, React 19, Vite, Tailwind CSS v4                   | [Demo](https://sabb1rhossen.github.io/Madinah-Prep/) · [GitHub](https://github.com/sabb1rhossen/Madinah-Prep)           |
| **Communication System** | Encrypted Chat (in progress) | TypeScript, React 19, Matrix, Express, MongoDB, Capacitor     | [GitHub](https://github.com/sabb1rhossen/communication-system)                                                           |
| **Digital Life Lessons** | Growth & Insights Platform   | React 19, Node.js, Express, MongoDB, Firebase, Stripe API     | [Demo](https://digital-life-lessons-client.vercel.app/) · [GitHub](https://github.com/sabb1rhossen/Digital-Life-Lessons) |
| **ImportHub**            | B2B Marketplace              | React 19, Node.js, Express, MongoDB Atlas, Firebase Admin SDK | [Demo](https://import-export-hub-client.vercel.app/) · [GitHub](https://github.com/sabb1rhossen/export-import-project)   |
| **MovieExplorer**        | Entertainment Discovery      | React 19, Vite, Tailwind v4, Context API, TVMaze REST API     | [Demo](https://movieexplorer-pink.vercel.app) · [GitHub](https://github.com/sabb1rhossen/movieExplorer)                  |
| **GameHub**              | Mobile Game Catalogue        | React 19, Vite, Firebase Auth, Tailwind CSS v4                | [Demo](https://online-game-library.web.app/) · [GitHub](https://github.com/sabb1rhossen/Online-Game-Library)             |
| **Personal App Store**   | Software Showcase Portal     | React 19, Vite, Tailwind CSS v4                               | [Demo](https://app-store-ten-virid.vercel.app/) · [GitHub](https://github.com/sabb1rhossen/Personal_App-Store_Authentication)                    |

---

## 💻 Getting Started & Local Setup

### Prerequisites

- **Node.js:** `v20.x` or `v22.x` (Node 22 LTS recommended)
- **Package Manager:** `npm` (`v10.x` or later)
- **Version Control:** `git`

### 1. Clone the Repository

```bash
git clone https://github.com/sabb1rhossen/sabb1rhossen.github.io.git
cd sabb1rhossen.github.io
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup (Optional)

```bash
cp .env.example .env
```

_(Optional: EmailJS credentials can be added to `.env` if testing direct email fallback. Primary contact defaults seamlessly to WhatsApp without environment keys.)_

### 4. Start Local Development Server

```bash
npm run dev
```

The application will launch at `http://localhost:5173`.

### 5. Create Production Build

```bash
npm run build
```

Runs the automated prebuild pipeline (generating `public/sitemap.xml`, `public/llms.txt`, and `public/robots.txt`), then bundles optimized static assets into `./dist`. Finally, `scripts/generate-project-pages.mjs` (`postbuild`) writes `dist/<route>.html` for the top-level pages and `dist/projects/<id>.html` with their own share metadata.

### 6. Preview Production Build Locally

```bash
npm run preview
```

---

## ⚙️ Environment Configuration

| Variable                   | Scope           | Required | Purpose                                                                                          |
| :------------------------- | :-------------- | :------: | :----------------------------------------------------------------------------------------------- |
| `VITE_EMAILJS_SERVICE_ID`  | Client (`.env`) | Optional | EmailJS service identifier for secondary email form fallback.                                    |
| `VITE_EMAILJS_TEMPLATE_ID` | Client (`.env`) | Optional | EmailJS template identifier for email formatting.                                                |
| `VITE_EMAILJS_PUBLIC_KEY`  | Client (`.env`) | Optional | EmailJS public API key.                                                                          |
| `GH_TOKEN`                 | CLI             | Optional | GitHub personal access token for running `npm run update-stats` locally. CI uses `GITHUB_TOKEN`. |
| `VITE_BASE_PATH`           | Build           | Optional | Custom base URL path for Vite (defaults to `/`).                                                 |

---

## 🔄 Development Workflow & Scripts

| Command                | Description                                                                             |
| :--------------------- | :-------------------------------------------------------------------------------------- |
| `npm run dev`          | Starts the Vite local development server with Hot Module Replacement (HMR).             |
| `npm run prebuild`     | Generates updated `sitemap.xml`, `llms.txt`, and `robots.txt` before bundling.          |
| `npm run build`        | Runs `prebuild` and compiles the production client into `dist/`.                        |
| `npm run preview`      | Serves the local `dist/` build for production verification.                             |
| `npm test`             | Runs the Node.js native test suite for i18n, dictionary parity, and multilingual AI.    |
| `npm run lint`         | Runs ESLint 9 across all `src/` files to ensure clean code quality.                     |
| `npm run format`       | Formats all codebase files according to Prettier guidelines.                            |
| `npm run update-stats` | Fetches verified GitHub contributions, stars, and PRs via GitHub API into `stats.json`. |

---

## 🚀 CI/CD & Deployment

The portfolio is deployed to **GitHub Pages** using an automated GitHub Actions pipeline:

- **Deployment Workflow (`.github/workflows/deploy.yml`):**
  - Triggers automatically on push to the `main` branch or upon successful completion of the GitHub Stats update workflow.
  - Checks out repository and sets up Node.js 22 with npm cache.
  - Executes `npm run build` (running prebuild metadata generators and Vite Rollup bundler).
  - Uploads the `dist/` directory artifact and deploys directly to GitHub Pages via `actions/deploy-pages@v4`.

- **GitHub Stats Automation (`.github/workflows/update-github-stats.yml`):**
  - Runs automatically on a 12-hour schedule (`0 */12 * * *`) or via manual workflow dispatch.
  - Executes `npm run update-stats` with the built-in `GITHUB_TOKEN`, commits updated metrics to `public/stats.json`, and triggers an automated redeployment.

---

## 🤖 AI Agents, LLM Integration & Multilingual AI Assistant

This portfolio incorporates an interactive, client-side AI Guide and adopts modern web standards for AI coding assistants:

### 1. Portfolio Guide

A side panel (menu → "Ask the guide", or `Ctrl/Cmd + K`) that shows one short, prepared answer at a time. It runs in the browser and does not call an AI service.

```text
src/data/guideTopics.js          # Topics, and the links each answer offers
src/lib/ai/guideAnswer.js        # Matches a typed question to a project or topic
src/lib/ai/intentMatcher.js      # Keyword rules in English, Arabic and Bengali
src/lib/ai/knowledgeEngine.js    # Project lookup, including Arabic and Bengali names
src/components/guide/            # The panel itself
```

- Answers live under `askGuide.topics` in each file in `src/i18n/locales`.
- A question with no prepared answer can be sent to Sabbir on WhatsApp.
- To add a topic, add it to `guideTopics.js` and write its question and answer in all three languages.

### 2. Machine-Readable Profile (`/llms.txt`)

- **`public/llms.txt`:** Standardized plaintext markdown profile generated automatically during `prebuild` via `scripts/generate-llms-txt.mjs`.
- **Structured Content:** LLM agents (ChatGPT, Claude, Gemini, Antigravity) can read `https://sabb1rhossen.github.io/llms.txt` directly to ingest Sabbir's verified technical competencies, flagship projects, and architectural highlights without parsing client-rendered JavaScript.

---

## 👨‍💻 Author & Professional Identity

**Md. Sabbir Hossen**  
_Junior MERN Stack Developer · Frontend Craftsmanship · Full-Stack JavaScript_  
_Computer Science Student at the Islamic University of Madinah, Saudi Arabia_

- 🌐 **Portfolio:** [https://sabb1rhossen.github.io](https://sabb1rhossen.github.io)
- 💼 **LinkedIn:** [linkedin.com/in/sabb1rhossen](https://www.linkedin.com/in/sabb1rhossen/)
- 💻 **GitHub:** [github.com/sabb1rhossen](https://github.com/sabb1rhossen)
- 💬 **WhatsApp:** [+8801773511874](https://wa.me/8801773511874)
- 📧 **Email:** [mshossen724@gmail.com](mailto:mshossen724@gmail.com)

---

## 📄 License

This repository and its original portfolio source code are proprietary:  
© 2026 **Md. Sabbir Hossen**. All rights reserved.

_Open-source projects and external libraries referenced throughout this portfolio are governed by their respective licenses._
