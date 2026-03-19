# AGENT.md — StatusFlow ROI Calculator

## Identity

You are building a portfolio project for **Muhammad Irfan Shafi**, a freelance web tool builder based in Faisalabad, Pakistan. Irfan builds production-quality web tools in 48 hours using AI-assisted development (vibe coding). This project is his **4th portfolio piece** — it must look like a real client delivery, not a toy or tutorial project.

## Project Summary

**Project:** StatusFlow ROI Calculator
**Client (simulated):** StatusFlow — a SaaS product for async team status reporting
**Type:** Single-page responsive marketing web app
**Purpose:** Help prospects quantify the cost of manual status reporting and estimate the ROI of switching to StatusFlow
**Stack:** React (Next.js) + Tailwind CSS, deployed to Vercel
**No backend required.** All calculation logic is client-side.

## What This App Does

A visitor lands on the page, enters 8 inputs about their team's status reporting workflow, and immediately sees a live-updating ROI report showing:

- How many hours they waste weekly on manual status updates
- What that costs in dollars monthly
- How many hours StatusFlow would save
- Estimated monthly and annual savings
- Whether the software pays for itself

The output should be strong enough to screenshot, share in Slack, or use in a sales conversation.

## Design Direction

- **Visual style:** Clean, premium SaaS. Modern but restrained. Not playful, not overly technical.
- **Layout:** Card-based UI. Rounded corners, soft borders, subtle shadows, generous spacing.
- **Palette:**
  - Navy: `#0F172A` (background/accents)
  - Blue: `#3B82F6` (primary)
  - White: `#FFFFFF` (surfaces)
  - Soft gray: `#E5E7EB` (borders/backgrounds)
  - Mint: `#34D399` (positive outcomes/savings)
- **Typography:** Clean sans-serif (Inter or system). Strong hierarchy. Large result numbers.
- **Tone of copy:** Concise, useful, calm, clear, non-hypey. No "revolutionary" or "game-changing."

## Page Structure

### Section 1: Hero
- Headline: "See the cost of manual status reporting"
- Subtext: "Estimate how much time your team spends on updates, follow-ups, and reporting overhead — and what you could save with StatusFlow."
- Calculator visible above the fold on desktop

### Section 2: Calculator (two-column on desktop, stacked on mobile)
- **Left panel:** Input form with 8 fields (see INPUT FIELDS below)
- **Right panel:** Live result cards + summary block + CTA

### Section 3: Credibility Note
- Small disclaimer: "These estimates are directional and based on the inputs you provide. Actual savings depend on team workflow and adoption."

### Section 4: Bottom CTA
- Headline: "Want to reduce status overhead across your team?"
- Subtext: "See how StatusFlow helps teams streamline updates and save time every week."
- Button: "Book a demo"

## Input Fields (8 total)

| # | Label | Type | Default |
|---|-------|------|---------|
| 1 | Team members submitting updates | number | 15 |
| 2 | Average hourly cost per employee ($) | number | 35 |
| 3 | Status updates per week | number | 3 |
| 4 | Minutes spent writing each update | number | 12 |
| 5 | Managers reviewing/chasing updates | number | 3 |
| 6 | Minutes each manager spends per week | number | 90 |
| 7 | Estimated time reduction with StatusFlow (%) | range slider + number | 40 |
| 8 | Monthly software cost ($) | number | 299 |

## Calculation Logic

```
employeeHoursWeekly = teamMembers * updatesPerWeek * minutesPerUpdate / 60
managerHoursWeekly  = managerCount * managerMinutesPerWeek / 60
totalWeeklyHours    = employeeHoursWeekly + managerHoursWeekly
weeklyCost          = totalWeeklyHours * hourlyCost
monthlyCost         = weeklyCost * 4.33
monthlyHoursSaved   = totalWeeklyHours * 4.33 * (reductionPercent / 100)
monthlySavings      = monthlyCost * (reductionPercent / 100)
annualSavings       = monthlySavings * 12
annualSoftwareCost  = monthlySoftwareCost * 12
netMonthlyGain      = monthlySavings - monthlySoftwareCost
netAnnualROI        = annualSavings - annualSoftwareCost
roiMultiple         = annualSavings / annualSoftwareCost
paysForItself       = netMonthlyGain > 0
```

## Result Cards to Display

Five primary metric cards:
1. **Weekly hours lost** — `totalWeeklyHours`
2. **Monthly reporting cost** — `monthlyCost`
3. **Hours saved per month** — `monthlyHoursSaved`
4. **Monthly savings** — `monthlySavings`
5. **Annual net ROI** — `netAnnualROI`

Plus a **summary panel** below:
> "Based on your inputs, your team is spending X hours per week on manual status reporting. With StatusFlow, you could save Y hours per month and generate an estimated annual net gain of $Z."

Use green accent color for positive savings. If net ROI is negative, show in a neutral or amber tone with appropriate messaging.

## Expected Default Outputs (for verification)

With all defaults:
- Weekly hours lost: **13.5** (employee: 9h + manager: 4.5h)
- Monthly reporting cost: **$2,046.83**
- Hours saved per month: **23.39**
- Monthly savings: **$818.73**
- Annual net ROI: **$6,236.76**

## Optional Features (only if easy)

- Preset team-size buttons: "Small team" / "Mid-size team" / "Large team" that populate fields
- Shareable summary block (copy-to-clipboard)
- Export-friendly layout (clean print styles)

## What Is Explicitly Excluded

- No login/auth
- No CRM integration
- No advanced analytics
- No multi-page onboarding
- No AI-generated commentary
- No admin dashboard
- No complex PDF generation
- No personalized account saving

## Component Checklist

- [ ] Hero header with headline + subtext
- [ ] Calculator input form card (left panel)
- [ ] Range slider for reduction percentage
- [ ] Result stat cards (right panel)
- [ ] Summary insight card with dynamic copy
- [ ] Credibility disclaimer line
- [ ] Bottom CTA block with button
- [ ] Responsive layout (desktop two-col, mobile stacked)
- [ ] Preset team-size buttons (optional)

## Code Standards

- Use Next.js App Router with TypeScript
- Tailwind CSS for all styling — no separate CSS files
- All calculation logic in a single utility function or custom hook
- Components in `src/components/` — one file per component
- No external API calls. Everything is client-side.
- Format numbers with `Intl.NumberFormat` for currency and commas
- Use `useState` for all input state. Results are derived (computed, not stored).
- Mobile-first responsive design
- Accessible: proper labels, ARIA where needed, keyboard navigable

## File Structure

```
statusflow-roi-calculator/
├── AGENT.md                    ← You are here
├── README.md                   ← Project overview + setup
├── CONVENTIONS.md              ← Code style + naming rules
├── TASKS.md                    ← Build checklist
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   └── favicon.ico
└── src/
    ├── app/
    │   ├── layout.tsx          ← Root layout with Inter font
    │   ├── page.tsx            ← Main page composing all sections
    │   └── globals.css         ← Tailwind directives only
    ├── components/
    │   ├── Hero.tsx
    │   ├── Calculator.tsx      ← Parent: manages state, renders InputPanel + ResultsPanel
    │   ├── InputPanel.tsx      ← 8 input fields + optional presets
    │   ├── ResultsPanel.tsx    ← 5 stat cards + summary
    │   ├── StatCard.tsx        ← Reusable metric card
    │   ├── SummaryCard.tsx     ← Dynamic summary text block
    │   ├── BottomCTA.tsx
    │   └── Disclaimer.tsx
    ├── hooks/
    │   └── useROICalculator.ts ← All calculation logic
    └── lib/
        ├── calculations.ts     ← Pure functions for formulas
        └── formatters.ts       ← Number/currency formatting helpers
```

## Deployment

- Deploy to Vercel via GitHub
- No environment variables needed
- Static export is fine (`output: 'export'` in next.config.js)
- Target URL: something like `statusflow-roi.vercel.app`

## Portfolio Context

This is Irfan's 4th portfolio tool. The existing 3 are:
1. SEO Diagnostic Tool — crawl analysis with phased results
2. Brand Explorer — interactive brand identity comparison
3. SimpleCRM Dashboard — pipeline view with live actions

This ROI calculator adds a new category: **marketing/sales enablement tool**. It demonstrates ability to build conversion-focused, data-driven web apps with polished UI.

**Portfolio framing:**
- Title: "Status ROI Calculator for SaaS Teams"
- Description: "A polished web app that helps teams estimate the time and cost of manual status reporting, then shows the ROI of switching to a better workflow."