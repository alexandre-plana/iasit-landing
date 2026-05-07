import type { ContextSource, Explainer, StepConfig, StepKey } from "@/types/landing";

export const STEP_ORDER: StepKey[] = ["run", "verify", "fix"];

export const contextSources: ContextSource[] = [
  { id: "task", short: "TSK", name: "Task JSON", desc: "TASK-08.json" },
  { id: "state", short: "LST", name: "Project Lite State", desc: "lite-state.json" },
  { id: "index", short: "RFI", name: "Repo File Index", desc: "filtered subset" },
  { id: "rules", short: "LRN", name: "Learned Rules", desc: "2 relevant rules" },
  { id: "memory", short: "MEM", name: "Project Memory", desc: "key decisions" },
  { id: "exec", short: "EXC", name: "Execution artifacts", desc: "EXEC-002-run.json" },
  { id: "findings", short: "FND", name: "Findings", desc: "FND-012 · high" },
  { id: "design", short: "DS", name: "Design System", desc: "if UI task" }
];

export const steps: Record<StepKey, StepConfig> = {
  run: {
    key: "run",
    label: "Run",
    taskRef: "TASK-08 · File Index UI",
    tokenCount: "3 240 / 8 000",
    tokenPercent: 40,
    tokenPolicy: "within budget",
    injectedSourceIds: ["task", "state", "index", "rules", "memory", "design"],
    blocks: [
      {
        tag: "task",
        tagLabel: "TASK",
        title: "TASK-08 — File Index UI",
        size: "1.2k",
        tone: "run",
        lines: [
          { label: "scope", value: "page FileIndex, scan, rescan, exclusions", tone: "run" },
          { label: "subtasks", value: "5 subtasks · 3 unstarted", tone: "run" },
          { label: "context", value: "src/pages/, scripts/iasit-prompt.ts", tone: "run" },
          { label: "outputs", value: "FileIndex page, rescan logic, manualSummary", tone: "run" }
        ]
      },
      {
        tag: "ctx",
        tagLabel: "CTX",
        title: "Project Lite State",
        size: "0.6k",
        tone: "run",
        lines: [
          { label: "phase", value: "V0.8 active", tone: "run" },
          { label: "last_run", value: "TASK-07 · done", tone: "run" },
          { label: "open", value: "TASK-08 · run pending", tone: "run" },
          { label: "findings", value: "0 open", tone: "run" }
        ]
      },
      {
        tag: "ctx",
        tagLabel: "RFI",
        title: "Repo File Index — filtered",
        size: "0.9k",
        lines: [
          { label: "src/pages/FileIndex.tsx", value: "not created yet", tone: "run" },
          { label: "scripts/iasit-prompt.ts", value: "prompt generator", tone: "run" },
          { label: "src/lib/indexer.ts", value: "scan logic", tone: "run" },
          { label: "—", value: "124 other files excluded from prompt" }
        ]
      },
      {
        tag: "rules",
        tagLabel: "RULES",
        title: "Learned Rules — 2 applicable",
        size: "0.3k",
        tone: "ok",
        lines: [
          { label: "LR-003", value: "Never overwrite manualSummary on rescan", tone: "ok" },
          { label: "LR-007", value: "Respect .gitignore exclusions in scan", tone: "ok" }
        ]
      }
    ],
    outputTitle: "Artifacts written",
    updates: [
      { artifact: "generated-prompts/", path: "TASK-08-run.md", status: "write" },
      { artifact: "executions/", path: "TASK-08/EXEC-002-run.json · pending", status: "create" },
      { artifact: "logs/", path: "TASK-08/EXEC-002-run.md · pending", status: "create" }
    ],
    stateRows: [
      { key: "TASK-08", value: "run pending", tone: "run" },
      { key: "open_findings", value: "0" },
      { key: "last_prompt", value: "run · TASK-08", tone: "run" }
    ]
  },
  verify: {
    key: "verify",
    label: "Verify",
    taskRef: "TASK-08 · checking EXEC-002",
    tokenCount: "2 810 / 8 000",
    tokenPercent: 35,
    tokenPolicy: "within budget",
    injectedSourceIds: ["task", "exec", "rules", "findings", "state"],
    blocks: [
      {
        tag: "task",
        tagLabel: "TASK",
        title: "TASK-08 — expected outputs",
        size: "0.8k",
        tone: "verify",
        lines: [
          { label: "outputs", value: "FileIndex page renders correctly", tone: "verify" },
          { label: "criteria", value: "rescan does not overwrite manualSummary", tone: "verify" },
          { label: "criteria", value: ".gitignore exclusions respected", tone: "verify" },
          { label: "criteria", value: "scan result matches disk state", tone: "verify" }
        ]
      },
      {
        tag: "exec",
        tagLabel: "EXEC",
        title: "Execution EXEC-002 — artifacts",
        size: "1.1k",
        tone: "verify",
        lines: [
          { label: "status", value: "completed", tone: "verify" },
          { label: "files", value: "src/pages/FileIndex.tsx · +312 lines", tone: "verify" },
          { label: "files", value: "src/lib/indexer.ts · +88 lines", tone: "verify" },
          { label: "summary", value: "File Index page with scan and rescan", tone: "verify" }
        ]
      },
      {
        tag: "rules",
        tagLabel: "RULES",
        title: "Learned Rules — verify scope",
        size: "0.3k",
        tone: "ok",
        lines: [
          { label: "LR-003", value: "Never overwrite manualSummary on rescan", tone: "ok" },
          { label: "LR-007", value: "Respect .gitignore exclusions in scan", tone: "ok" }
        ]
      },
      {
        tag: "finding",
        tagLabel: "FINDING",
        title: "Finding rules — how to produce findings",
        size: "0.2k",
        tone: "finding",
        lines: [
          { label: "produce", value: "VerificationFinding if criterion fails", tone: "finding" },
          { label: "fields", value: "id, severity, title, evidence, relatedFiles" },
          { label: "avoid", value: "duplicate finding for same issue", tone: "run" }
        ]
      }
    ],
    outputTitle: "Findings produced",
    updates: [
      { artifact: "FND-012", path: "rescan overwrites locked manualSummary · high", status: "flag" },
      { artifact: "generated-prompts/", path: "TASK-08-verify.md · written", status: "write" },
      { artifact: "executions/", path: "TASK-08/EXEC-002-verify.json · written", status: "update" }
    ],
    stateRows: [
      { key: "TASK-08", value: "verify done", tone: "verify" },
      { key: "open_findings", value: "1", tone: "verify" },
      { key: "last_prompt", value: "verify · TASK-08", tone: "verify" }
    ]
  },
  fix: {
    key: "fix",
    label: "Fix",
    taskRef: "TASK-08 · FND-012",
    tokenCount: "1 940 / 8 000",
    tokenPercent: 24,
    tokenPolicy: "minimal context",
    injectedSourceIds: ["task", "findings", "rules", "exec", "index"],
    blocks: [
      {
        tag: "finding",
        tagLabel: "FINDING",
        title: "FND-012 — rescan overwrites manualSummary",
        size: "0.7k",
        tone: "fix",
        lines: [
          { label: "severity", value: "high", tone: "finding" },
          { label: "evidence", value: "rescanIndex() replaces all summaries unconditionally", tone: "fix" },
          { label: "relatedFiles", value: "src/lib/indexer.ts:88 · rescanIndex()", tone: "fix" },
          { label: "suggestedFix", value: "preserve summary if manualSummary is locked", tone: "fix" }
        ]
      },
      {
        tag: "exec",
        tagLabel: "EXEC",
        title: "Latest execution — EXEC-002",
        size: "0.4k",
        lines: [
          { label: "filesChanged", value: "src/lib/indexer.ts", tone: "fix" },
          { label: "attempt", value: "1st fix attempt", tone: "run" },
          { label: "prior_fix", value: "none", tone: "run" }
        ]
      },
      {
        tag: "rules",
        tagLabel: "RULES",
        title: "Learned Rules — applicable",
        size: "0.2k",
        tone: "fix",
        lines: [
          { label: "LR-003", value: "Never overwrite manualSummary on rescan", tone: "ok" },
          { label: "—", value: "LR-007 excluded · not relevant to this finding" }
        ]
      },
      {
        tag: "ctx",
        tagLabel: "RFI",
        title: "Repo File Index — scoped to finding",
        size: "0.3k",
        lines: [
          { label: "src/lib/indexer.ts", value: "scan · rescan logic", tone: "fix" },
          { label: "—", value: "all other files excluded" }
        ]
      }
    ],
    outputTitle: "State after fix",
    updates: [
      { artifact: "generated-prompts/", path: "TASK-08-fix-FND-012.md · written", status: "write" },
      { artifact: "FND-012", path: "status → fix pending", status: "update" },
      { artifact: "learned-rules/", path: "LR-003 · reinforced after fix", status: "learn" }
    ],
    stateRows: [
      { key: "TASK-08", value: "fix pending", tone: "fix" },
      { key: "FND-012", value: "fix generated", tone: "fix" },
      { key: "last_prompt", value: "fix · FND-012", tone: "fix" }
    ]
  }
};

export const explainers: Explainer[] = [
  {
    key: "run",
    title: "Implement with the right context.",
    desc: "The run prompt is assembled from the task, the project state, filtered file index, and applicable learned rules. The AI gets what it needs — not the whole repo.",
    items: [
      "Task JSON — scope, subtasks, deliverables",
      "Project Lite State — where the project stands",
      "Repo File Index — filtered, not full tree",
      "Learned Rules — relevant to this task",
      "Design System + Mockups — if UI task"
    ]
  },
  {
    key: "verify",
    title: "Check the result independently.",
    desc: "Verify doesn't trust the run's status field. It receives the execution artifacts, expected outputs, and validation criteria. If something is wrong, it produces a finding.",
    items: [
      "Execution artifacts — what the run produced",
      "Expected outputs — explicit acceptance gates",
      "Files changed — diff-aware context",
      "Existing findings — no duplicate detection",
      "Finding rules — how to produce findings"
    ]
  },
  {
    key: "fix",
    title: "Correct based on evidence.",
    desc: "Fix is targeted. It receives only the selected findings, their evidence, and the minimal context needed to correct them. A new verify must confirm the fix.",
    items: [
      "Selected findings — targeted, not all open",
      "suggestedFix + evidence — concrete basis",
      "Related files — scoped to finding",
      "Learned Rules — what not to repeat",
      "Previous attempts — history of this fix"
    ]
  }
];

export const whyCards = [
  ["01", "Context that fits", "Short, relevant, sourced. The AI gets what the task needs — file index, rules, state — not an entire repo dump."],
  ["02", "Verification that counts", "Verify is independent from run. A finding is concrete evidence — not a flag, not a guess."],
  ["03", "Rules that persist", "A fixed finding can become a learned rule. Future prompts inject it when relevant. The same bug doesn't repeat."],
  ["04", "External-agent compatible", "Use Claude, Codex, Cursor, or any external agent. iasit structures, traces and verifies — it doesn't replace your tool."]
] as const;

export const diskTree = `data/projects/kin/
  project.json
  tasks/
    TASK-V0.8-08.json
  executions/
    TASK-08/EXEC-002-run.json
    TASK-08/EXEC-002-verify.json
  findings/
    FND-012.json
  logs/
    TASK-08/EXEC-002-run.md
  context/
    lite-state.json
    repo-file-index.json
    project-memory.json
    learned-rules.json
  generated-prompts/
    TASK-08-run.md
    TASK-08-verify.md
    TASK-08-fix-FND-012.md`;
