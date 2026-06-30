import { routeIntent } from "./intent-router";
import { createPlan } from "./planner";
import { verifyRisk } from "./risk-verifier";
import { simulateExecution } from "./execution-simulator";
import { finalizeReport } from "./finalizer";
import { recordTrace } from "../traces/trace-recorder";
import type { AgentReport } from "./types";

export function runBloomAgent(prompt: string): AgentReport {
  const intent = routeIntent(prompt);
  const plan = createPlan(intent);
  const risk = verifyRisk(plan);
  const simulatedExecution = simulateExecution(intent);
  const trace = recordTrace(intent);

  return {
    prompt,
    intent,
    plan,
    risk,
    simulatedExecution,
    report: finalizeReport(intent),
    trace
  };
}
