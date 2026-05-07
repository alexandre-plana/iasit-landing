import type { StepConfig } from "@/types/landing";

type OutputPanelProps = {
  activeStep: StepConfig;
};

export function OutputPanel({ activeStep }: OutputPanelProps) {
  return (
    <aside className="output-panel" aria-label="Artifacts and state updates">
      <div className="output-panel__title">{activeStep.outputTitle}</div>
      <div>
        {activeStep.updates.map((update, index) => (
          <div
            className="update-item"
            style={{ animationDelay: `${index * 80}ms` }}
            key={`${activeStep.key}-${update.artifact}-${update.path}`}
          >
            <div className="update-item__header">
              <span className="update-item__artifact">{update.artifact}</span>
              <span className={`update-item__status update-item__status--${update.status}`}>{update.status}</span>
            </div>
            <div className="update-item__path">{update.path}</div>
          </div>
        ))}
      </div>

      <div className="state-summary">
        <div className="state-summary__title">Project Lite State — after</div>
        {activeStep.stateRows.map((row) => (
          <div className="state-row" key={`${activeStep.key}-${row.key}`}>
            <span className="state-row__key">{row.key}</span>
            <span className={["state-row__value", row.tone ? `state-row__value--${row.tone}` : ""].filter(Boolean).join(" ")}>{row.value}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
