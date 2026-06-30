import { readFileSync } from "node:fs";

export type ProviderConfig = {
  type: "mock" | "openai-compatible";
  baseUrl?: string;
  apiKey?: string;
};

export type RuntimeConfig = {
  mode: "mock" | "provider";
  providers: Record<string, ProviderConfig>;
  models: {
    router: string;
    planner: string;
    risk: string;
    finalizer: string;
  };
  riskProfile?: "conservative" | "balanced" | "aggressive";
};

export function loadConfig(path?: string): RuntimeConfig {
  if (!path) {
    return defaultConfig();
  }

  const raw = readFileSync(path, "utf8");
  return normalizeConfig(JSON.parse(raw));
}

export function defaultConfig(): RuntimeConfig {
  return {
    mode: "mock",
    providers: {
      mock: {
        type: "mock"
      }
    },
    models: {
      router: "mock/router",
      planner: "mock/planner",
      risk: "mock/risk",
      finalizer: "mock/finalizer"
    },
    riskProfile: "conservative"
  };
}

export function normalizeConfig(value: RuntimeConfig): RuntimeConfig {
  if (!value.providers || !value.models) {
    throw new Error("Invalid config: providers and models are required");
  }

  if (value.mode !== "mock" && value.mode !== "provider") {
    throw new Error("Invalid config: mode must be mock or provider");
  }

  return value;
}

export function resolveEnvRef(value?: string): string | undefined {
  if (!value) return value;
  if (!value.startsWith("env:")) return value;
  return process.env[value.slice(4)];
}
