# iasit Landing Vite

React/Vite landing page for iasit, centered around the AI workflow:

```txt
Run → Verify → Fix ↩ re-verify
Context sources → Prompt assembler → Artifacts / state updates
```

## Stack

- React
- TypeScript
- Vite
- Vitest
- CSS design system with custom tokens

## Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```

## Structure

```txt
src/
  App.tsx
  main.tsx
  components/
    flow/
      FlowEngine.tsx
      StepTabs.tsx
      ContextSourcesPanel.tsx
      PromptAssembler.tsx
      PromptBlock.tsx
      OutputPanel.tsx
    layout/
      NavBar.tsx
      Footer.tsx
    sections/
      HeroSection.tsx
      ExplainersSection.tsx
      WhySection.tsx
      DiskFirstSection.tsx
    ui/
      Badge.tsx
  data/
    landing-data.ts
    landing-data.test.ts
  design-system/
    tokens.css
    global.css
    components.css
  styles/
    landing.css
  types/
    landing.ts
```

## Design system

See [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

Core design decisions:

- dark technical UI;
- serif headline for desirability;
- mono metadata and prompt content;
- semantic workflow colors for run, verify, fix, findings and learned rules;
- disk-first artifact visualization.

## Notes

The current page is data-driven. To update copy or mock artifact content, edit `src/data/landing-data.ts` first.
