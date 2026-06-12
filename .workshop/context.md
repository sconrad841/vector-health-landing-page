# Vector Health Landing Page Context

## Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS + Lucide Icons + Recharts
- **Backend**: FastAPI (Python) under `/api` prefix

## Theme & Palette
- Background: `#FFFFFF`
- Soft surface: `#F8FAF8`
- Pale green: `#EDF4ED`
- Light green: `#DCE8DC`
- Primary green: `#2E7D3B`
- Deep green: `#1F5F2E`
- Main text: `#151515`
- Muted text: `#6F6F6F`
- Light border: `#E6E8E6`
- Card shadow: `rgba(0, 0, 0, 0.06)`
- Radius: `24px` (`var(--radius)`) for high-premium minimal rounded corners.

## Key Architecture & Components
- **`Header.tsx`**: Translucent background, sticky scrolling effects, responsive drawer.
- **`Hero.tsx`**: Highly aesthetic 2-column hero with glowing gradients, copy bullets, and floating dashboard cards mimicking a real mobile interface.
- **`Problem.tsx` & `Solution.tsx`**: Highlighting health optimization tracking problems and visually structured solution models (Cabinet, Schedule, Trend chart).
- **`Features.tsx`**: Organized feature grid showcasing Cabinet, Builder, Reminders, Goals, Scans, Syncing, Score, and Coaching capabilities.
- **`Analytics.tsx`**: Interactive metric tab switcher that seamlessly toggles the Recharts trend line graph (Sleep, Energy, Protocol).
- **`VectorScore.tsx`**: Comprehensive weighted score summary breakdown using animated green indicators.
- **`ProtocolManagement.tsx`**: Structured medication cabinet checklist with status indicators (AM, Midday, PM, Weekly).
- **`GoalProgressSection.tsx`**: Clear target milestones and progress bars.
- **`AICoach.tsx`**: Beautiful mock conversational assistant showcasing safe health observations.
- **`EaseOfUse.tsx`**: Reinforcing clarity against database overload.
- **`ScreensPreview.tsx`**: High-fidelity tabbed interface switcher allowing visitors to preview Dashboard, Cabinet, Protocol, and Trends screens.
- **`Waitlist.tsx`**: Validation-supported registration form submitting focus vectors to the FastAPI backend.
- **`Footer.tsx`**: Fully compliant minimal layout with standard medical disclaimers.

## Backend Routes (`routes.py`)
- `POST /api/waitlist`: Receives `name`, `email`, and `tracking_focus` lists, validates inputs using Pydantic, logs registrations to console, and returns success payloads. Contains documentation for future Supabase or Neon relational persistence.
