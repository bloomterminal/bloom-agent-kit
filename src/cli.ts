import { runBloomAgent } from "./index";

const prompt = process.argv.slice(2).join(" ") || "Find the best yield path for 1,000 USDC.";
const result = runBloomAgent(prompt);

console.log(JSON.stringify(result, null, 2));
