export type AgentTraceStep = {
  step: string;
  status: "done" | "warning" | "blocked";
  detail: string;
};

export type RiskReport = {
  score: number;
  level: "low" | "medium" | "high";
  notes: string[];
};

export type AgentReport = {
  prompt: string;
  intent: string;
  plan: string[];
  risk: RiskReport;
  simulatedExecution: string[];
  report: string;
  trace: AgentTraceStep[];
};
