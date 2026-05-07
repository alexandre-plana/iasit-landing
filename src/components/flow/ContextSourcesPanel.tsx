import { contextSources } from "@/data/landing-data";
import type { StepConfig } from "@/types/landing";

type ContextSourcesPanelProps = {
  activeStep: StepConfig;
};

export function ContextSourcesPanel({ activeStep }: ContextSourcesPanelProps) {
  return (
    <aside className="context-panel" aria-label="Context sources">
      <div className="context-panel__title">Context sources</div>
      {contextSources.map((source) => {
        const isInjected = activeStep.injectedSourceIds.includes(source.id);

        return (
          <div
            key={source.id}
            className={[
              "context-source",
              isInjected ? "context-source--injected" : "",
              isInjected ? `context-source--${activeStep.key}` : ""
            ].filter(Boolean).join(" ")}
          >
            <div className="context-source__icon">{source.short}</div>
            <div className="context-source__info">
              <div className="context-source__name">{source.name}</div>
              <div className="context-source__desc">{source.desc}</div>
            </div>
            <div className="context-source__arrow">→</div>
          </div>
        );
      })}
    </aside>
  );
}
