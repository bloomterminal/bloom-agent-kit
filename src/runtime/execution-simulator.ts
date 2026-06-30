export function simulateExecution(intent: string): string[] {
  if (intent === "yield_strategy") {
    return [
      "Simulate reading 1,000 USDC balance",
      "Simulate comparing Morpho and Aave routes",
      "Simulate selecting a conservative vault route",
      "Simulate preparing transaction preview"
    ];
  }

  if (intent === "portfolio_rebalance") {
    return [
      "Simulate reading wallet allocation",
      "Simulate reducing overweight exposure",
      "Simulate moving into lower-risk allocation",
      "Simulate preparing rebalance receipt"
    ];
  }

  if (intent === "tokenized_markets") {
    return [
      "Simulate reading tokenized-market watchlist",
      "Simulate filtering by liquidity and issuer risk",
      "Simulate building a research summary",
      "Simulate preparing watchlist report"
    ];
  }

  return [
    "Simulate reading wallet state",
    "Simulate selecting workflow",
    "Simulate preparing action report"
  ];
}
