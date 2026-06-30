import type { AgentTraceStep } from "../runtime/types";

export function traceStep(role: string, detail: string, durationMs = 1): AgentTraceStep {
  const completedAt = new Date();
  const startedAt = new Date(completedAt.getTime() - durationMs);

  return {
    step: role,
    role,
    status: "done",
    detail,
    startedAt: startedAt.toISOString(),
    completedAt: completedAt.toISOString(),
    durationMs
  };
}
