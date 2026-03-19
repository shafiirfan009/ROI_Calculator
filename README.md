# StatusFlow ROI Calculator

A static single-page ROI calculator for StatusFlow, a SaaS team status reporting tool. Users enter eight workflow inputs and see live savings estimates based on manual reporting overhead.

## Stack

- Next.js 14 App Router
- TypeScript with `strict` mode
- Tailwind CSS
- Static export via `next build`

## Features

- Eight editable workflow inputs with sensible defaults
- One-click operating presets for startup, growth, and enterprise teams
- Live ROI calculations with no backend or external state
- Five result cards covering hours lost, current cost, recovered time, gross savings, and annual net ROI
- Dynamic summary block highlighting break-even or positive-return scenarios
- Conversion-focused single-page layout with hero, calculator, CTA, and disclaimer

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BottomCTA.tsx
│   ├── Calculator.tsx
│   ├── Disclaimer.tsx
│   ├── Hero.tsx
│   ├── InputPanel.tsx
│   ├── ResultsPanel.tsx
│   ├── StatCard.tsx
│   └── SummaryCard.tsx
└── lib/
    ├── calculations.ts
    └── formatters.ts
```

## Core Formulas

| Metric | Formula |
| --- | --- |
| Employee hours/week | `teamMembers * updatesPerWeek * minutesPerUpdate / 60` |
| Manager hours/week | `managers * managerMinutesPerWeek / 60` |
| Monthly cost | `totalWeeklyHours * hourlyCost * 4.33` |
| Monthly savings | `monthlyCost * (reductionPercent / 100)` |
| Annual net ROI | `(monthlySavings * 12) - (softwareCost * 12)` |

## Notes

- All calculations are implemented as pure functions in `src/lib/calculations.ts`.
- Formatting helpers live in `src/lib/formatters.ts`.
- No environment variables are required.

## License

MIT
