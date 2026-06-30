import type { CandidateAction } from "./types";

export function verifyRisk(plan: string[], candidates: CandidateAction[]) {
  const highRisk = candidates.some((candidate) => candidate.risk === "high");
  const mediumRisk = candidates.some((candidate) => candidate.risk === "medium");

  return {
    score: highRisk ? 48 : mediumRisk ? 68 : 82,
    level: highRisk ? "high" as const : mediumRisk ? "medium" as const : "low" as const,
    notes: [
      "Mock execution only",
      "No real wallet signing",
      "No live funds are moved",
      `Plan contains ${plan.length} simulated steps`,
      `Reviewed ${candidates.length} candidate action(s)`
    ]
  };
}
