import { loadConfig } from "./config";
import { runBloomAgent } from "./runtime/orchestrator";

const config = loadConfig("examples/mock.config.json");
const result = runBloomAgent({
  prompt: "Find the best yield path for 1,000 USDC.",
  pipeline: "yield",
  config
});

if (result.intent !== "yield_strategy") {
  throw new Error("Verification failed: expected yield_strategy intent");
}

if (!result.plan.length || !result.trace.length || !result.simulatedExecution.length) {
  throw new Error("Verification failed: missing workflow artifacts");
}

if (result.metrics.providerMode !== "mock") {
  throw new Error("Verification failed: expected mock provider mode");
}

console.log("Bloom Agent Kit verification passed");
