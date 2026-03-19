# Conventions

## Code Style

- Use TypeScript everywhere
- Keep component names in PascalCase
- Keep helper and utility functions in camelCase
- Prefer small, explicit props objects over implicit shared state
- Keep calculations pure and free of UI concerns

## UI Conventions

- Use navy, blue, white, gray, and mint as the primary palette
- Keep cards rounded and high-contrast
- Make positive ROI visually distinct
- Keep copy concise and conversion-oriented

## State Conventions

- Store only raw user inputs in React state
- Recompute derived ROI values from pure helpers
- Avoid external state libraries

## File Conventions

- One component per file
- Default export for components
- Shared business logic belongs in `src/lib`
