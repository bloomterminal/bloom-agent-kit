import { loadConfig } from "./config";
import { PIPELINES } from "./pipelines/profiles";
import { runBloomAgent } from "./runtime/orchestrator";
import type { WorkflowMode } from "./runtime/types";

type ParsedArgs = {
  command: string;
  prompt: string;
  configPath?: string;
  pipeline?: string;
  json: boolean;
  adaptive: boolean;
  baseline: boolean;
};

function parseArgs(argv: string[]): ParsedArgs {
  const [command = "run", ...rest] = argv;
  const promptParts: string[] = [];
  const parsed: ParsedArgs = {
    command,
    prompt: "",
    json: false,
    adaptive: false,
    baseline: false
  };

  for (let i = 0; i < rest.length; i += 1) {
    const value = rest[i];

    if (value === "--config") {
      parsed.configPath = rest[++i];
      continue;
    }

    if (value === "--pipeline") {
      parsed.pipeline = rest[++i];
      continue;
    }

    if (value === "--json") {
      parsed.json = true;
      continue;
    }

    if (value === "--adaptive") {
      parsed.adaptive = true;
      continue;
    }

    if (value === "--baseline") {
      parsed.baseline = true;
      continue;
    }

    promptParts.push(value);
  }

  parsed.prompt = promptParts.join(" ") || "Find the best yield path for 1,000 USDC.";
  return parsed;
}

function printTrace(result: ReturnType<typeof runBloomAgent>): void {
  for (const step of result.trace) {
    console.log(`[${step.role}] ${step.detail}`);
  }

  console.log("");
  console.log(result.report);
  console.log("");
  console.log(`risk=${result.risk.level} score=${result.risk.score} duration=${result.metrics.totalDurationMs}ms`);
}

const args = parseArgs(process.argv.slice(2));

if (args.command === "pipelines") {
  for (const pipeline of PIPELINES) {
    console.log(`${pipeline.id}: ${pipeline.label} - ${pipeline.description}`);
  }
  process.exit(0);
}

if (args.command === "doctor") {
  const config = loadConfig(args.configPath);
  console.log(JSON.stringify({
    status: "ok",
    mode: config.mode,
    providers: Object.keys(config.providers),
    models: config.models,
    riskProfile: config.riskProfile ?? "conservative"
  }, null, 2));
  process.exit(0);
}

if (args.command !== "run") {
  console.error(`Unknown command: ${args.command}`);
  process.exit(1);
}

const config = loadConfig(args.configPath);
const mode: WorkflowMode = args.baseline ? "baseline" : args.adaptive ? "adaptive" : "fixed";
const result = runBloomAgent({
  prompt: args.prompt,
  mode,
  pipeline: args.pipeline,
  config
});

if (args.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  printTrace(result);
}
