# Bahan Blesscomn IGNITE · Mei 2026 Microsite

Frontend-only devotional microsite for **Bahan Blesscomn IGNITE · Mei 2026**,
theme **Dipimpin Roh Kudus**, Week 2 focus **Belajar Mendengar Suara Roh
Kudus**.

## Run Locally

The default `npm` shim on this machine is currently broken, so use the explicit
Node.js npm path:

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Build for production:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run build
```

## Main Libraries

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion for restrained scroll and reveal motion
- React Three Fiber + Drei for the decorative signal orb
- Lenis for smooth scrolling
- lucide-react for icons

No backend, API calls, or database are used.

## GitHub Pages

This project is ready for GitHub Pages through
`.github/workflows/deploy.yml`. The Vite base path is automatically derived
from the GitHub repository name during GitHub Actions builds, so the same
codebase can be deployed to either the source repo or a dedicated deploy repo.
Local development still runs from `/`.

## Structure

- `src/data/devotionalContent.ts` - primary content/config file for future themes
- `src/components/HeroSection.tsx` - opening experience and CTA actions
- `src/components/SessionFlowNav.tsx` - leader/session navigation
- `src/components/NoiseSection.tsx` - interactive noise bubbles
- `src/components/ScriptureSection.tsx` - main and supporting verses
- `src/components/CoreMessageSection.tsx` - main devotional explanation
- `src/components/ListeningProcess.tsx` - Pause, Filter, Align, Obey process
- `src/components/SignalVsNoise.tsx` - discernment checklist
- `src/components/RadioTuneSection.tsx` - radio tuning illustration
- `src/components/ReflectionModal.tsx` - personal reflection prompts
- `src/components/DiscussionAccordion.tsx` - Blesscomn discussion questions
- `src/components/ChallengeSection.tsx` - 7-day Tune In challenge
- `src/components/FacilitatorNotes.tsx` - leader tips and suggested flow
- `src/components/ClosingSection.tsx` - closing prayer and share summary

## Editing Future Blesscomn Themes

Most future monthly edits should happen in `src/data/devotionalContent.ts`.
Update:

- `meta` for month, theme, focus, and ministry
- `hero`, `opening`, `scripture`, and `coreMessage` for the teaching direction
- `process.steps` if the discipleship process changes
- `discernment`, `illustration`, `reflection`, and `discussion` for session material
- `challenge.days`, `facilitatorNotes`, `closing`, and `share`

The components are intentionally data-driven so the site can be reused without
rewriting layout logic.
