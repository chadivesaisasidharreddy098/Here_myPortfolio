# Sai Sasidhar Reddy Chadive — AI, Cloud & API Portfolio

A modern, minimalist personal portfolio built for **Sai Sasidhar Reddy Chadive** — MCA (Generative AI) student at **SRM University, Chennai** (`2025–2027`, 1st Year CGPA: `8.80`).

## Visual Style & Stack

- **Palette**: Warm archival white (`#F6F4EF`), deep black (`#0A0A0B`), warm grey, and restrained **vermilion** accent (`#C2412D` / `#E05A45`), with full light & dark modes.
- **Typography**: `Cormorant Garamond` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Tech**: React 19, Vite 6, TypeScript, Tailwind CSS v4, Framer Motion, Three.js (subtle interactive orbital sculpture), Lucide icons, and lazy-loaded `jsPDF`.

## Sections & Pages

1. **Home (`/`)**
   - `01` Introduction — Bold hero, 3D sculpture, `Explore My Work`, `Download Resume (PDF)`.
   - `02` About Me — Portrait (`public/profile-photo.jpg`), story, MCA (8.80), BCA (8.38), AICTE & Google AI-ML Virtual Internship.
   - `03` Core Focus Areas — Interactive orbital map across Generative AI, Agentic AI, Multi-Agent Systems, Cybersecurity, API & Integration, and Cloud & DevOps.
   - `04` Selected Projects — Full-width case studies: **CTIaaS** (`In Progress` · Expected March 2027), **FintechAPI** (`In Progress`), and **Holistic Fit** (`2024`).
   - `05` Technical Skills — Interactive typographic matrix (zero percentage bars).
   - `06` Experience & Education — Horizontal scroll timeline (vertical on mobile).
   - `07` Currently Building — Live status ledger with `localStorage` status toggling.
   - `08` Certifications & Workshops — All 5 verified certifications + 3 attended sessions.
   - `09` Contact — Direct email, phone, GitHub, LinkedIn, Resume download & contact form link.
2. **Dedicated Routes**: `/projects`, `/projects/:slug`, `/ctiaas`, `/resume` (with `/cv` redirect), and `/contact`.

## Commands

```bash
npm install
npm run dev -- --host   # Run locally and on your mobile Wi-Fi network
npm run lint            # TypeScript check
npm run build           # Production build to dist/
npm run preview         # Preview production build
```

Update profile data, projects, skills, and credentials inside **`src/data/universe.ts`**.
