import type { AgentReport, PipelineId, WorkflowMode } from "./types";
import type { RuntimeConfig } from "../config";
import { routeIntent } from "./intent-router";
import { createPlan } from "./planner";
import { verifyRisk } from "./risk-verifier";
import { simulateExecution } from "./execution-simulator";
import { finalizeReport } from "./finalizer";
import { traceStep } from "../traces/trace-recorder";

export type RunOptions = {
  prompt: string;
  mode?: WorkflowMode;
  pipeline?: string;
  config: RuntimeConfig;
};

export function runBloomAgent(options: RunOptions): AgentReport {
  const started = Date.now();
  const mode = options.mode ?? "fixed";
  const routed = routeIntent(options.prompt, options.pipeline);
  const pipeline = routed.pipeline as PipelineId;

  const planOutput = mode === "baseline"
    ? {
        steps: ["Send prompt directly to final report path"],
        candidates: [
          {
            id: "baseline",
            title: "Baseline single-path response",
            protocol: "Baseline",
            rationale: "Used for comparison against the orchestrated flow.",
            risk: "medium" as const
          }
        ]
      }
    : createPlan(routed.intent, pipeline);

  const risk = verifyRisk(planOutput.steps, planOutput.candidates);
  const simulatedExecution = mode === "baseline"
    ? ["No staged simulation in baseline mode"]
    : simulateExecution(pipeline, planOutput.candidates);
  const report = finalizeReport(routed.intent, planOutput.candidates, risk);

  const trace = [
    traceStep("intent-router", `Detected intent: ${routed.intent}`),
    traceStep("planner", `Created ${planOutput.steps.length} step(s) and ${planOutput.candidates.length} candidate action(s)`),
    traceStep("risk-verifier", `Risk level ${risk.level}, score ${risk.score}`),
    traceStep("execution-simulator", simulatedExecution[0] ?? "Simulation complete"),
    traceStep("finalizer", "Generated user-facing report")
  ];

  return {
    prompt: options.prompt,
    mode,
    pipeline,
    intent: routed.intent,
    plan: planOutput.steps,
    candidates: planOutput.candidates,
    risk,
    simulatedExecution,
    report,
    trace,
    metrics: {
      totalDurationMs: Date.now() - started,
      steps: trace.length,
      providerMode: options.config.mode === "provider" ? "provider" : "mock"
    }
  };
}
