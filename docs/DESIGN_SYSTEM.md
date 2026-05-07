# iasit Landing Design System

## Direction

The landing page uses a dark, technical, editorial visual direction:

- dark control-plane surface;
- serif headline for desirability and contrast;
- mono labels for traceability, artifacts and prompt content;
- semantic color mapping for the AI workflow;
- compact panels, small labels, visible data density.

The key visual metaphor is:

```txt
Context sources → Prompt assembler → Artifacts / state updates
Run → Verify → Fix ↩ re-verify
```

## Typography

Defined in `src/design-system/tokens.css`:

- `--iasit-font-sans`: DM Sans — body, cards, navigation;
- `--iasit-font-serif`: Instrument Serif — hero and section titles;
- `--iasit-font-mono`: JetBrains Mono — tokens, paths, prompt blocks, labels.

## Color tokens

### Surfaces

| Token | Use |
|---|---|
| `--iasit-bg` | page background |
| `--iasit-bg-elevated` | side panels, section panels |
| `--iasit-card` | central prompt assembler |
| `--iasit-card-hover` | raised control surfaces |
| `--iasit-border` | default grid/panel boundaries |
| `--iasit-border-strong` | active controls |

### Text

| Token | Use |
|---|---|
| `--iasit-fg` | primary text |
| `--iasit-fg-muted` | body copy / secondary text |
| `--iasit-fg-faint` | labels / subdued metadata |

### Workflow semantics

| Token | Meaning |
|---|---|
| `--iasit-run` | run / implementation / generated prompt |
| `--iasit-verify` | verification / evidence / re-verify loop |
| `--iasit-fix` | targeted correction |
| `--iasit-ok` | valid, within budget, created |
| `--iasit-finding` | failed criterion / finding |
| `--iasit-memory` | learned rule / memory update |

## Core components

### FlowEngine

`src/components/flow/FlowEngine.tsx`

The central interactive component. Owns the active step state and passes it to:

- `StepTabs`
- `ContextSourcesPanel`
- `PromptAssembler`
- `OutputPanel`

### StepTabs

`Run → Verify → Fix ↩ re-verify`

The return action explicitly sets the active step back to `verify`, because a fix should be confirmed by a new verification.

### ContextSourcesPanel

Shows all available context sources, highlighting only those injected for the active mode.

### PromptAssembler

Displays the simulated prompt sections and token budget. Blocks are data-driven from `src/data/landing-data.ts`.

### OutputPanel

Shows generated/written artifacts and the resulting Project Lite State snapshot.

## Data model

Types live in `src/types/landing.ts`.

Data lives in `src/data/landing-data.ts`.

The data layer intentionally separates content from UI so copy, context sources, prompts and artifact rows can be updated without editing component structure.

## Responsive rules

At `max-width: 900px`:

- the three-column flow collapses to the prompt assembler only;
- side context/output panels are hidden;
- explainers, why cards and disk section become single-column.

At `max-width: 640px`:

- page padding is reduced;
- CTAs stack vertically;
- lifecycle arrows are hidden to reduce clutter.

## Testing expectations

Tests cover:

- lifecycle order: `run → verify → fix`;
- injected context source integrity;
- fix uses findings, run does not;
- `StepTabs` renders the re-verify loop.
