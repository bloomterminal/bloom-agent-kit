import type { CandidateAction, RiskReport } from "./types";

export function finalizeReport(intent: string, candidates: CandidateAction[], risk: RiskReport): string {
  const best = candidates[0];

  return [
    `Intent: ${intent}.`,
    `Selected simulated path: ${best.title}.`,
    `Risk level: ${risk.level} (${risk.score}/100).`,
    "This is a public-safe mock DeFAI workflow. It demonstrates orchestration, planning, risk checks, and simulated execution without moving real funds."
  ].join(" ");
}
