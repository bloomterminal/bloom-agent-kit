export type WorkflowMode = "fixed" | "adaptive" | "baseline";

export type PipelineId = "yield" | "rebalance" | "tokenized-markets" | "risk-review" | "general";

export type AgentTraceStep = {
  step: string;
  role: string;
  status: "done" | "warning" | "blocked";
  detail: string;
  startedAt: string;
  completedAt: string;
  durationMs: number;
};

export type RiskReport = {
  score: number;
  level: "low" | "medium" | "high";
  notes: string[];
};

export type CandidateAction = {
  id: string;
  title: string;
  protocol: string;
  rationale: string;
  estimatedApy?: number;
  risk: "low" | "medium" | "high";
};

export type AgentReport = {
  prompt: string;
  mode: WorkflowMode;
  pipeline: PipelineId;
  intent: string;
  plan: string[];
  candidates: CandidateAction[];
  risk: RiskReport;
  simulatedExecution: string[];
  report: string;
  trace: AgentTraceStep[];
  metrics: {
    totalDurationMs: number;
    steps: number;
    providerMode: "mock" | "provider";
  };
};
