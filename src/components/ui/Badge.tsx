import type { PromptTone } from "@/types/landing";

type BadgeProps = {
  children: string;
  tone?: PromptTone;
  className?: string;
};

export function Badge({ children, tone, className = "" }: BadgeProps) {
  return <span className={["badge", tone ? `badge--${tone}` : "", className].filter(Boolean).join(" ")}>{children}</span>;
}
