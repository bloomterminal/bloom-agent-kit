import type { AgentTraceStep } from "../runtime/types";

export function recordTrace(intent: string): AgentTraceStep[] {
  return [
    { step: "Intent router", status: "done", detail: `Detected intent: ${intent}` },
    { step: "Planner", status: "done", detail: "Created simulated strategy plan" },
    { step: "Risk verifier", status: "done", detail: "Checked mock risk constraints" },
    { step: "Execution simulator", status: "done", detail: "Prepared simulated execution path" },
    { step: "Finalizer", status: "done", detail: "Generated user-facing report" }
  ];
}
