# Plan: Premium Vector Health Landing Page

## Context
Vector Health is a premium, minimal, design-forward health optimization tracking application. This landing page needs to feel modern, sleek, and highly polished, reflecting the design styles of Apple Health, WHOOP, Function Health, Oura, and Levels. It must communicate: "Detailed health analytics without the complexity."

The project is built on the **React (Vite) + FastAPI** stack. We will create a highly responsive, pixel-perfect frontend using Tailwind CSS, including floating dashboard mockups, progress animations, interactive analytics charts, and a functional waitlist form connected to a backend FastAPI route.

---

## Scope & Non-Goals
### In Scope
- **Sticky Header**: Translucent, backdrop blur, custom logo, smooth navigation.
- **Hero Section**: Two-column layout with high-impact copy and a premium floating dashboard mockup.
- **Problem Section**: 4 clean problem cards with hover lift and icons.
- **Solution Section**: 3 solution focus cards with inline mockup previews (Cabinet, Protocol, Trends).
- **Feature Breakdown Section**: Responsive 3-column grid highlighting core features with icons.
- **Analytics Section**: Split layout showing copy + an interactive 7-day trends dashboard mockup.
- **Vector Score Section**: Custom gauge/percentage visualizer highlighting daily momentum.
- **Protocol Management Section**: Mock cabinet and protocol builder interface showing AM, Midday, PM, and Weekly tasks.
- **Goal Progress Section**: Interactively animated progress cards matching the custom dashboard aesthetic.
- **AI Coach Section**: Interactive chat bubble mockup showcasing personalized, safe observations.
- **Ease-of-Use Section**: Value proposition grid demonstrating dashboard clarity.
- **App Screens Preview Section**: Clean tabbed or grid visual carousel of Vector's primary pages.
- **Waitlist CTA Section**: Working React form with field validation, clean success state, and backend connection.
- **Footer**: Sleek layout with proper medical disclaimers and navigation links.
- **FastAPI Waitlist Route**: A working POST `/api/waitlist` route to store waitlist signups in memory (and log for future database persistence, with TODOs for Supabase integration).

### Non-Goals
- Full product dashboard application (only interactive mockups are in-scope).
- Real Supabase database integration (deferred with a `TODO` as requested; in-memory waitlist on the FastAPI backend is used).

---

## Implementation Plan

### 1. Styling & Tailwind Integration (`src/index.css`)
- Configure CSS variables in `:root` for Vector Health's exact premium palette:
  - Background: `#FFFFFF`
  - Soft surface: `#F8FAF8`
  - Pale green: `#EDF4ED`
  - Light green: `#DCE8DC`
  - Primary green: `#2E7D3B`
  - Deep green: `#1F5F2E`
  - Main text: `#151515`
  - Muted text: `#6F6F6F`
  - Light border: `#E6E8E6`
  - Card shadow: `rgba(0,0,0,0.06)`
- Define border radius styles (corners: large radius `20px` to `28px`).
- Include custom subtle floating and pulsing animations to bring mockups to life.

### 2. Frontend Components (`src/components/*`)
Create separate modular React components for ease of maintenance and professional layout:
- **`Header.tsx`**: transcluent navbar, sticky, blurred backdrop, mobile menu drawer.
- **`Hero.tsx`**: Headline, subtitle, CTA buttons, floating app dashboard mockup with animated progress bars (Goal, Protocol PM/AM, Vector Score).
- **`Problem.tsx`**: Grid of pain points (Scattered protocols, missed timing, disconnected data, unclear progress).
- **`Solution.tsx`**: Cards focusing on Organize, Track, and Understand.
- **`Features.tsx`**: Medicine Cabinet, Protocol Builder, Dose Reminders, Goal Progress, Lab & Scan Uploads, Apple Health Integration, Recovery Tracking, Vector Score, AI Coach.
- **`Analytics.tsx`**: Simple 7-day health trends chart using `recharts` showing sleep, energy, recovery.
- **`VectorScore.tsx`**: Animated dial/score counter with consistency horizontal progress bars.
- **`ProtocolManagement.tsx`**: Two-column layout showing dosage schedules and timing features.
- **`GoalProgressSection.tsx`**: Detailed progress cards with animated progress fill.
- **`AICoach.tsx`**: Chat visualizer showing safe insights with interactive chips.
- **`EaseOfUse.tsx`**: Focus grid proving detailed insights without complexity.
- **`ScreensPreview.tsx`**: Interactive selector allowing visitors to toggle between Dashboard, Cabinet, Protocol, and Trends screens.
- **`Waitlist.tsx`**: Form with fields `name`, `email`, and `tracking_focus` multiselect. POSTs to `/api/waitlist`.
- **`Footer.tsx`**: Premium, compliance-safe footer with medical disclaimer.

### 3. Backend Routes (`routes.py`)
- Define a Pydantic model for waitlist signups.
- Create `/api/waitlist` route:
  - Receives `name`, `email`, and `tracking_focus` lists.
  - Logs signups to standard output / logger.
  - Returns positive JSON response with details.
  - Includes code comments / docstring TODO for Supabase connection.

### 4. App Coordination (`src/App.tsx`)
- Tie all components together.
- Maintain global state if needed (e.g. current active section, scroll behavior).
- Ensure fully responsive padding and modern typography.

---

## Verification Plan

### Automated/Code Verification
- Run TypeScript compilation: `bunx --bun vite build` (verifies zero static type errors).
- Confirm code patterns obey the `verbatimModuleSyntax` rules (all type imports use `import type`).

### End-to-End Manual Testing
1. **Interactive Elements**:
   - Verify Header sticky backdrop blur on scroll.
   - Confirm toggle navigation works on mobile.
   - Test toggle buttons on `ScreensPreview` component and ensure mockup matches selected screen.
   - Test sub-metric selection in the Analytics mockup.
2. **Waitlist Validation**:
   - Attempt submission with empty values or invalid email to confirm zod/react-hook-form error messages are shown.
   - Submit valid credentials, verify successful mock transition (beautiful success checkmark/success state), and verify POST request to `/api/waitlist` is executed correctly.
3. **Responsive Visual Auditing**:
   - Inspect page on standard widths: Mobile (375px), Tablet (768px), and Desktop (1280px+). Ensure no visual clipping, proper text scaling, and perfect spacing.
