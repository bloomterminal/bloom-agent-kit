import type { AgentProvider } from "./types";

export const mockProvider: AgentProvider = {
  name: "mock",
  async complete(prompt: string) {
    return {
      text: `Mock provider received: ${prompt}`,
      mode: "mock"
    };
  }
};
