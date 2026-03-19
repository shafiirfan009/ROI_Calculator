# TASKS.md — Build Checklist

## Phase 1: Project Setup

- [ ] Initialize Next.js project with TypeScript + Tailwind
- [ ] Configure `tailwind.config.ts` with custom colors (navy, mint)
- [ ] Set up Inter font in `layout.tsx`
- [ ] Add metadata (title, description, og tags)
- [ ] Configure `next.config.js` for static export
- [ ] Verify `npm run dev` starts clean

## Phase 2: Core Logic (no UI yet)

- [ ] Create `src/lib/calculations.ts` with all pure calculation functions
- [ ] Create `src/lib/formatters.ts` with currency/number formatting helpers
- [ ] Create `src/hooks/useROICalculator.ts` hook
- [ ] Verify default inputs produce expected outputs:
  - Weekly hours lost: 13.5
  - Monthly reporting cost: $2,046.83
  - Hours saved/month: 23.39
  - Monthly savings: $818.73
  - Annual net ROI: $6,236.76

## Phase 3: Components — Structure First

- [ ] Build `Hero.tsx` — headline, subtext
- [ ] Build `StatCard.tsx` — reusable metric card (label, value, optional icon)
- [ ] Build `SummaryCard.tsx` — dynamic text summary
- [ ] Build `InputPanel.tsx` — 8 input fields with labels and defaults
- [ ] Build `ResultsPanel.tsx` — 5 StatCards + SummaryCard
- [ ] Build `Calculator.tsx` — state manager, renders InputPanel + ResultsPanel
- [ ] Build `Disclaimer.tsx` — small credibility note
- [ ] Build `BottomCTA.tsx` — headline + button
- [ ] Compose all in `page.tsx`

## Phase 4: Styling & Polish

- [ ] Apply color palette: navy background, white cards, blue accents, mint for savings
- [ ] Two-column layout on desktop (input left, results right)
- [ ] Stacked layout on mobile (inputs first, results below)
- [ ] Style input fields: clean borders, proper spacing, focus states
- [ ] Style range slider for reduction percentage
- [ ] Style result cards: large numbers, clear labels, subtle shadows
- [ ] Style summary card: slightly larger, distinct background
- [ ] Green/mint for positive ROI, amber/neutral for negative
- [ ] Add preset team-size buttons (Small / Mid-size / Large)
- [ ] Responsive check: test at 375px, 768px, 1024px, 1440px

## Phase 5: Interactions & Edge Cases

- [ ] Live calculation updates on every input change
- [ ] Handle edge cases: zero team members, zero hours, negative ROI
- [ ] Range slider syncs with number display
- [ ] Preset buttons populate all fields smoothly
- [ ] Number inputs reject non-numeric characters
- [ ] Tab order is logical (inputs → results → CTA)

## Phase 6: Final Polish

- [ ] Add subtle animations: result cards fade/slide on value change
- [ ] Print-friendly styles (optional)
- [ ] Copy-to-clipboard on summary card (optional)
- [ ] Favicon
- [ ] Final review of all copy — no typos, no placeholder text
- [ ] Lighthouse check: aim for 95+ on Performance, Accessibility, Best Practices

## Phase 7: Deploy

- [ ] Push to GitHub
- [ ] Connect to Vercel
- [ ] Verify live deployment works
- [ ] Test on mobile device
- [ ] Screenshot for portfolio

## Verification Checklist

- [ ] All 8 inputs work and have correct defaults
- [ ] Results update live as inputs change
- [ ] Default outputs match expected values
- [ ] Summary text is grammatically correct with dynamic values
- [ ] Negative ROI shows appropriate messaging
- [ ] Responsive: works on mobile, tablet, desktop
- [ ] No console errors
- [ ] All text is readable (contrast ratio passes WCAG AA)