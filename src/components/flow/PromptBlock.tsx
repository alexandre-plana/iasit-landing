import { Badge } from "@/components/ui/Badge";
import type { PromptBlock as PromptBlockType, StepKey } from "@/types/landing";

type PromptBlockProps = {
  block: PromptBlockType;
  activeKey: StepKey;
  index: number;
};

export function PromptBlock({ block, activeKey, index }: PromptBlockProps) {
  return (
    <article
      className={["prompt-block", block.tone ? `prompt-block--${block.tone}` : ""].filter(Boolean).join(" ")}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="prompt-block__header">
        <Badge tone={block.tone}>{block.tagLabel}</Badge>
        <span className="prompt-block__title">{block.title}</span>
        <span className="prompt-block__size">{block.size}</span>
      </div>
      <div className="prompt-block__content">
        {block.lines.map((line) => (
          <div key={`${activeKey}-${block.title}-${line.label}-${line.value}`}>
            <span className="prompt-line__label">{line.label.padEnd(12, " ")}</span>
            <span className={line.tone ? `prompt-line__value--${line.tone}` : ""}>{line.value}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
