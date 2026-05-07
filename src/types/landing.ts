export type StepKey = "run" | "verify" | "fix";

export type ContextSource = {
  id: string;
  short: string;
  name: string;
  desc: string;
};

export type PromptTone = "run" | "verify" | "fix" | "ok" | "finding" | "memory";

export type PromptLine = {
  label: string;
  value: string;
  tone?: PromptTone;
};

export type PromptBlock = {
  tag: string;
  tagLabel: string;
  title: string;
  size: string;
  tone?: PromptTone;
  lines: PromptLine[];
};

export type UpdateStatus = "write" | "update" | "create" | "flag" | "learn";

export type UpdateItem = {
  artifact: string;
  path: string;
  status: UpdateStatus;
};

export type StateRow = {
  key: string;
  value: string;
  tone?: StepKey;
};

export type StepConfig = {
  key: StepKey;
  label: string;
  taskRef: string;
  tokenCount: string;
  tokenPercent: number;
  tokenPolicy: string;
  injectedSourceIds: string[];
  blocks: PromptBlock[];
  outputTitle: string;
  updates: UpdateItem[];
  stateRows: StateRow[];
};

export type Explainer = {
  key: StepKey;
  title: string;
  desc: string;
  items: string[];
};
