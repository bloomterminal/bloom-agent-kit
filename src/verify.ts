import { runBloomAgent } from "./index";

const result = runBloomAgent("Find the best yield path for 1,000 USDC.");

if (!result.intent || !result.plan.length || !result.trace.length) {
  throw new Error("Verification failed");
}

console.log("Bloom Agent Kit verification passed");
