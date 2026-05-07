import { STEP_ORDER, steps } from "@/data/landing-data";
import type { StepKey } from "@/types/landing";

type StepTabsProps = {
  activeKey: StepKey;
  onChange: (key: StepKey) => void;
};

export function StepTabs({ activeKey, onChange }: StepTabsProps) {
  return (
    <div className="step-tabs" role="tablist" aria-label="Prompt lifecycle">
      {STEP_ORDER.map((key, index) => {
        const isActive = activeKey === key;
        const isBeforeOrActive = STEP_ORDER.indexOf(activeKey) >= index;

        return (
          <div className="step-tabs__item" key={key}>
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              className={["step-tab", `step-tab--${key}`, isActive ? "step-tab--active" : ""].filter(Boolean).join(" ")}
              onClick={() => onChange(key)}
            >
              <span className="step-tab__dot" />
              <span className="step-tab__label">{steps[key].label}</span>
            </button>
            {index < STEP_ORDER.length - 1 && (
              <span className={["step-tabs__arrow", isBeforeOrActive ? "step-tabs__arrow--active" : ""].filter(Boolean).join(" ")}>→</span>
            )}
          </div>
        );
      })}
      <button
        type="button"
        className={["step-tabs__return", activeKey === "fix" ? "step-tabs__return--active" : ""].filter(Boolean).join(" ")}
        onClick={() => onChange("verify")}
        aria-label="Return from fix to verify"
      >
        <span>↩</span>
        re-verify
      </button>
    </div>
  );
}
