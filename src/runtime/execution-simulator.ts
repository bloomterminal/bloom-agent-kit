import type { CandidateAction, PipelineId } from "./types";

export function simulateExecution(pipeline: PipelineId, candidates: CandidateAction[]): string[] {
  const selected = candidates[0];

  if (pipeline === "yield") {
    return [
      "Simulate reading 1,000 USDC balance",
      `Simulate selecting candidate: ${selected.title}`,
      "Simulate preparing approval-free transaction preview",
      "Simulate creating a user receipt"
    ];
  }

  if (pipeline === "rebalance") {
    return [
      "Simulate reading wallet allocation",
      `Simulate selecting candidate: ${selected.title}`,
      "Simulate reducing overweight exposure",
      "Simulate preparing rebalance receipt"
    ];
  }

  if (pipeline === "tokenized-markets") {
    return [
      "Simulate reading tokenized-market watchlist",
      "Simulate filtering by liquidity and issuer risk",
      "Simulate building a research summary",
      "Simulate preparing watchlist report"
    ];
  }

  return [
    "Simulate reading workflow state",
    `Simulate selecting candidate: ${selected.title}`,
    "Simulate preparing action report"
  ];
}
