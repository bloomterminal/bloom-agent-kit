export function createPlan(intent: string): string[] {
  if (intent === "yield_strategy") {
    return [
      "Scan mock Morpho and Aave opportunities",
      "Compare APY, liquidity, and protocol risk",
      "Select a simulated allocation path",
      "Prepare user-facing explanation"
    ];
  }

  if (intent === "portfolio_rebalance") {
    return [
      "Read mock wallet positions",
      "Identify overweight and underweight assets",
      "Create simulated rebalance route",
      "Run risk verification"
    ];
  }

  if (intent === "tokenized_markets") {
    return [
      "Collect mock tokenized-market context",
      "Compare liquidity, issuer, and risk notes",
      "Create a simulated watchlist plan",
      "Prepare a final report"
    ];
  }

  return [
    "Understand user intent",
    "Collect mock market context",
    "Create simulated workflow",
    "Return transparent report"
  ];
}
