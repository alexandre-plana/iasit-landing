import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StepTabs } from "@/components/flow/StepTabs";

describe("StepTabs", () => {
  it("renders the lifecycle and the re-verify loop", () => {
    render(<StepTabs activeKey="run" onChange={vi.fn()} />);

    expect(screen.getByRole("tab", { name: "Run" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Verify" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Fix" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Return from fix to verify" })).toHaveTextContent("re-verify");
  });
});
