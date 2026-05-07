import { useState } from "react";
import { PromptBlock } from "@/components/flow/PromptBlock";
import type { StepConfig } from "@/types/landing";

type PromptAssemblerProps = {
  activeStep: StepConfig;
};

export function PromptAssembler({ activeStep }: PromptAssemblerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="prompt-assembler" aria-label="Prompt assembler">
      <div className="prompt-assembler__header">
        <div className="prompt-assembler__left">
          <div className={`prompt-mode prompt-mode--${activeStep.key}`}>
            <span className="prompt-mode__live">●</span>
            {activeStep.label}
          </div>
          <span className="prompt-assembler__task-ref">{activeStep.taskRef}</span>
        </div>
        <button
          type="button"
          className={["prompt-assembler__copy", copied ? "prompt-assembler__copy--copied" : ""].filter(Boolean).join(" ")}
          onClick={handleCopy}
        >
          {copied ? "✓ copied" : "copy prompt"}
        </button>
      </div>

      <div className="prompt-assembler__body">
        {activeStep.blocks.map((block, index) => (
          <PromptBlock key={`${activeStep.key}-${block.title}`} block={block} index={index} activeKey={activeStep.key} />
        ))}
      </div>

      <div className="token-meter" aria-label="Prompt token estimate">
        <span className="token-meter__label">tokens</span>
        <div className="token-meter__bar-wrap">
          <div className="token-meter__bar" style={{ width: `${activeStep.tokenPercent}%` }} />
        </div>
        <span className="token-meter__count">{activeStep.tokenCount}</span>
        <span className="token-meter__policy">{activeStep.tokenPolicy}</span>
      </div>
    </section>
  );
}
