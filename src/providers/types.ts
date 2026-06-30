export type ProviderResult = {
  text: string;
  mode: "mock" | "provider";
};

export interface AgentProvider {
  name: string;
  complete(prompt: string): Promise<ProviderResult>;
}
