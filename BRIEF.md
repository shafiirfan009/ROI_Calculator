# BRIEF.md — Original Client Brief (Reference Only)

> This file preserves the original client brief and build spec for reference.
> The actionable build instructions are in AGENT.md and TASKS.md.
> If there's a conflict, AGENT.md is the source of truth.

---

## Project Overview

**Project name:** StatusFlow ROI Calculator
**Company:** StatusFlow
**Project type:** Fixed-scope marketing web app
**Primary goal:** Help prospects quantify the cost of manual status reporting and estimate the ROI of using StatusFlow.

This app functions as a polished, conversion-friendly tool that supports lead generation, buyer education, and sales conversations.

## Business Goal

A lightweight web app that makes the product's value obvious in numbers. Instead of saying "StatusFlow saves teams time," prospects input a few details and immediately see:

- How much time is being lost today
- What that wasted time costs
- How much they could save with StatusFlow
- Whether the software pays for itself

## Target User

- Founders
- Operations leads
- Team managers
- Department heads
- Small SaaS teams
- Async-first or distributed teams

## Core Use Case

A prospect visits the landing page, enters a few team and workflow numbers, and gets a clean visual ROI report in under a minute.

## Success Criteria

- Understandable in under 10 seconds
- Inputs are simple and low-friction
- Result feels credible and useful
- Visual design feels premium
- Output is strong enough to screenshot, share, or use in sales context
- Feels more like a product experience than a plain calculator

## Scope

### Included
- Single responsive web page
- Custom-branded UI
- 6–8 input fields
- Live calculation logic
- Visual results section
- CTA section below results
- Deployed live

### Optional (only if easy)
- Preset assumptions for team sizes
- Shareable summary block
- Export-friendly result layout

### Excluded
- Login/auth
- CRM integration
- Advanced analytics
- Multi-page onboarding
- AI-generated commentary
- Admin dashboard
- Complex PDF generation
- Personalized account saving

## User Flow

1. **Land on page** → immediately understand what the tool does
2. **Enter inputs** → left panel contains calculator form (8 fields)
3. **See results live** → right panel updates as inputs change
4. **CTA** → "Book a demo" or "See how StatusFlow works"

## Input Fields

1. Team members submitting updates (default: 15)
2. Average hourly cost per employee, $ (default: 35)
3. Status updates per week (default: 3)
4. Minutes spent writing each update (default: 12)
5. Managers reviewing/chasing updates (default: 3)
6. Minutes each manager spends per week (default: 90)
7. Estimated time reduction with StatusFlow, % (default: 40)
8. Monthly software cost, $ (default: 299)

## Calculation Logic

### A. Weekly employee update time
`teamMembers × updatesPerWeek × minutesPerUpdate / 60`

### B. Weekly manager overhead time
`managers × managerMinutesPerWeek / 60`

### C. Total weekly hours lost
`A + B`

### D. Weekly reporting cost
`C × hourlyCost`

### E. Monthly reporting cost
`D × 4.33`

### F. Monthly hours saved
`C × 4.33 × (reductionPercent / 100)`

### G. Monthly savings
`E × (reductionPercent / 100)`

### H. Annual savings
`G × 12`

### I. Annual software cost
`monthlySoftwareCost × 12`

### J. Net annual ROI
`H - I`

### K. Net monthly gain
`G - monthlySoftwareCost`

### L. ROI multiple
`H / I`

### M. Payback indicator
`"Pays for itself"` or `"Doesn't yet pay for itself"`

## Results Cards

1. Weekly hours lost
2. Monthly reporting cost
3. Hours saved per month
4. Monthly savings
5. Annual net ROI

Plus summary panel:
> "Based on your inputs, your team is spending X hours per week on manual status reporting. With StatusFlow, you could save Y hours per month and generate an estimated annual net gain of $Z."

## UI Direction

### Visual style
- Clean, premium SaaS, modern but restrained
- Clear spacing, not playful, not overly technical

### Layout
- Card-based UI, rounded corners, soft borders, subtle shadows
- Quiet gradients only if tasteful
- Strong typography hierarchy

### Palette
- Navy: #0F172A
- Blue: #3B82F6
- White: #FFFFFF
- Soft gray: #E5E7EB
- Mint: #34D399

### Copy tone
- Concise, useful, calm, clear, non-hypey
- Avoid: "revolutionary", "game-changing", "10x", exaggerated claims

## Default Output Verification

Using defaults (15 team, $35/hr, 3 updates/wk, 12 min/update, 3 managers, 90 min/mgr/wk, 40% reduction, $299/mo):

- Employee hours/week: 15 × 3 × 12 / 60 = 9.0
- Manager hours/week: 3 × 90 / 60 = 4.5
- Total weekly hours: 13.5
- Weekly cost: 13.5 × 35 = $472.50
- Monthly cost: 472.50 × 4.33 = $2,045.93
- Monthly hours saved: 13.5 × 4.33 × 0.4 = 23.38
- Monthly savings: 2,045.93 × 0.4 = $818.37
- Annual savings: 818.37 × 12 = $9,820.44
- Annual software: 299 × 12 = $3,588
- Net annual ROI: $6,232.44

*(Minor rounding differences expected depending on implementation)*

## Portfolio Framing

**Title:** Status ROI Calculator for SaaS Teams
**Description:** A polished web app that helps teams estimate the time and cost of manual status reporting, then shows the ROI of switching to a better workflow.