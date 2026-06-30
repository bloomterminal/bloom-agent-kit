import type { AgentProvider } from "./types";

export const mockProvider: AgentProvider = {
  name: "mock",
  async complete(request) {
    return {
      text: `[mock:${request.role}] ${request.prompt}`,
      mode: "mock",
      tokens: {
        prompt: request.prompt.length,
        completion: 16
      }
    };
  }
};
