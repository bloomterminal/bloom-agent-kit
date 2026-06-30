export function verifyRisk(plan: string[]) {
  return {
    score: 82,
    level: "low" as const,
    notes: [
      "Mock execution only",
      "No real wallet signing",
      "No live funds are moved",
      `Plan contains ${plan.length} simulated steps`
    ]
  };
}
