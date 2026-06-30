export function routeIntent(prompt: string): string {
  const text = prompt.toLowerCase();

  if (text.includes("yield") || text.includes("apy") || text.includes("usdc")) {
    return "yield_strategy";
  }

  if (text.includes("rebalance")) {
    return "portfolio_rebalance";
  }

  if (text.includes("risk")) {
    return "risk_check";
  }

  if (text.includes("tokenized") || text.includes("rwa") || text.includes("treasury")) {
    return "tokenized_markets";
  }

  return "general_defai_research";
}
