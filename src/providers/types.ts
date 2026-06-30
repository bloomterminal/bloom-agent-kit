export type ProviderRequest = {
  model: string;
  prompt: string;
  role: string;
};

export type ProviderResult = {
  text: string;
  mode: "mock" | "provider";
  tokens?: {
    prompt: number;
    completion: number;
  };
};

export interface AgentProvider {
  name: string;
  complete(request: ProviderRequest): Promise<ProviderResult>;
}
