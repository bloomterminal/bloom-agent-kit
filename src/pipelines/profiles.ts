import type { PipelineId } from "../runtime/types";

export type PipelineProfile = {
  id: PipelineId;
  label: string;
  description: string;
  roles: string[];
};

export const PIPELINES: PipelineProfile[] = [
  {
    id: "yield",
    label: "Yield Strategy",
    description: "Compare mock DeFi yield paths with risk notes and simulated execution.",
    roles: ["intent-router", "planner", "risk-verifier", "execution-simulator", "finalizer"]
  },
  {
    id: "rebalance",
    label: "Portfolio Rebalance",
    description: "Create a mock rebalance plan from wallet state and risk profile.",
    roles: ["intent-router", "planner", "risk-verifier", "execution-simulator", "finalizer"]
  },
  {
    id: "tokenized-markets",
    label: "Tokenized Markets",
    description: "Build a tokenized markets watchlist with liquidity and issuer-risk notes.",
    roles: ["intent-router", "planner", "risk-verifier", "execution-simulator", "finalizer"]
  },
  {
    id: "risk-review",
    label: "Risk Review",
    description: "Review a proposed DeFAI workflow for safety, privacy, and operational risk.",
    roles: ["intent-router", "planner", "risk-verifier", "finalizer"]
  },
  {
    id: "general",
    label: "General DeFAI Research",
    description: "Route broad AI-native capital workflow questions into a mock research flow.",
    roles: ["intent-router", "planner", "finalizer"]
  }
];

export function getPipeline(id: string): PipelineProfile {
  return PIPELINES.find((pipeline) => pipeline.id === id) ?? PIPELINES[0];
}
