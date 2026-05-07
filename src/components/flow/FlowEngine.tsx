import { useState } from "react";
import { ContextSourcesPanel } from "@/components/flow/ContextSourcesPanel";
import { OutputPanel } from "@/components/flow/OutputPanel";
import { PromptAssembler } from "@/components/flow/PromptAssembler";
import { StepTabs } from "@/components/flow/StepTabs";
import { steps } from "@/data/landing-data";
import type { StepKey } from "@/types/landing";

export function FlowEngine() {
  const [activeKey, setActiveKey] = useState<StepKey>("run");
  const activeStep = steps[activeKey];

  return (
    <section id="flow-engine" className={`flow-engine tone-${activeKey}`}>
      <StepTabs activeKey={activeKey} onChange={setActiveKey} />
      <div className="flow-layout">
        <ContextSourcesPanel activeStep={activeStep} />
        <PromptAssembler activeStep={activeStep} />
        <OutputPanel activeStep={activeStep} />
      </div>
    </section>
  );
}
