import type { CandidateAction, PipelineId } from "./types";
import { getMockAaveMarkets } from "../adapters/mock-aave";
import { getMockMorphoVaults } from "../adapters/mock-morpho";
import { getMockTokenizedMarkets } from "../adapters/mock-tokenized-markets";

export type PlanOutput = {
  steps: string[];
  candidates: CandidateAction[];
};

export function createPlan(intent: string, pipeline: PipelineId): PlanOutput {
  if (pipeline === "yield") {
    const aave = getMockAaveMarkets();
    const morpho = getMockMorphoVaults();

    return {
      steps: [
        "Read mock wallet balances",
        "Scan mock Morpho and Aave opportunities",
        "Compare APY, liquidity, and protocol risk",
        "Select a simulated allocation path",
        "Prepare user-facing explanation"
      ],
      candidates: [
        {
          id: "morpho-usdc-conservative",
          title: "Route 1,000 USDC to a conservative Morpho vault",
          protocol: "Morpho",
          rationale: `${morpho[0].vault} has the strongest mock risk-adjusted yield in this run.`,
          estimatedApy: morpho[0].apy,
          risk: "low"
        },
        {
          id: "aave-usdc-supply",
          title: "Supply 1,000 USDC into Aave",
          protocol: "Aave",
          rationale: `${aave[0].asset} market has high mock liquidity and low risk.`,
          estimatedApy: aave[0].apy,
          risk: "low"
        }
      ]
    };
  }

  if (pipeline === "rebalance") {
    return {
      steps: [
        "Read mock wallet positions",
        "Identify overweight and underweight assets",
        "Create simulated rebalance route",
        "Run risk verification"
      ],
      candidates: [
        {
          id: "rebalance-stable-core",
          title: "Shift mock allocation toward a stablecoin core",
          protocol: "Mock Wallet",
          rationale: "Reduces volatility in the simulated portfolio.",
          risk: "low"
        }
      ]
    };
  }

  if (pipeline === "tokenized-markets") {
    const markets = getMockTokenizedMarkets();
    return {
      steps: [
        "Collect mock tokenized-market context",
        "Compare liquidity, issuer, and risk notes",
        "Create a simulated watchlist plan",
        "Prepare a final report"
      ],
      candidates: markets.map((market, index) => ({
        id: `market-${index + 1}`,
        title: `Review ${market.market}`,
        protocol: "Tokenized Markets",
        rationale: `Status: ${market.status}. Included for public-safe watchlist simulation.`,
        risk: market.risk as "low" | "medium" | "high"
      }))
    };
  }

  if (pipeline === "risk-review") {
    return {
      steps: [
        "Parse proposed workflow",
        "Identify wallet, provider, and execution boundaries",
        "Flag privacy and operational risks",
        "Return mitigation notes"
      ],
      candidates: [
        {
          id: "risk-review-default",
          title: "Review workflow before execution",
          protocol: "Risk Verifier",
          rationale: "No real action should execute before risk boundaries are clear.",
          risk: "medium"
        }
      ]
    };
  }

  return {
    steps: [
      "Understand user intent",
      "Collect mock market context",
      "Create simulated workflow",
      "Return transparent report"
    ],
    candidates: [
      {
        id: "general-research",
        title: "Run public-safe DeFAI research workflow",
        protocol: "Bloom Agent Kit",
        rationale: `Intent detected as ${intent}.`,
        risk: "low"
      }
    ]
  };
}
