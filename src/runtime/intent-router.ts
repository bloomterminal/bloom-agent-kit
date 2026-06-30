import type { PipelineId } from "./types";

export function routeIntent(prompt: string, requestedPipeline?: string): { intent: string; pipeline: PipelineId } {
  const text = prompt.toLowerCase();

  if (requestedPipeline && requestedPipeline !== "general") {
    return { intent: requestedPipeline.replace("-", "_"), pipeline: requestedPipeline as PipelineId };
  }

  if (text.includes("yield") || text.includes("apy") || text.includes("usdc") || text.includes("vault")) {
    return { intent: "yield_strategy", pipeline: "yield" };
  }

  if (text.includes("rebalance") || text.includes("allocation")) {
    return { intent: "portfolio_rebalance", pipeline: "rebalance" };
  }

  if (text.includes("risk") || text.includes("privacy") || text.includes("exploit")) {
    return { intent: "risk_review", pipeline: "risk-review" };
  }

  if (text.includes("tokenized") || text.includes("rwa") || text.includes("treasury")) {
    return { intent: "tokenized_markets", pipeline: "tokenized-markets" };
  }

  return { intent: "general_defai_research", pipeline: "general" };
}
