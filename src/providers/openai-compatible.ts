import type { AgentProvider } from "./types";

export function createOpenAICompatibleProvider(baseUrl: string, apiKey: string): AgentProvider {
  return {
    name: "openai-compatible",
    async complete(request) {
      if (!apiKey) {
        throw new Error("Missing provider API key");
      }

      const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: request.model,
          messages: [{ role: "user", content: request.prompt }]
        })
      });

      if (!response.ok) {
        throw new Error(`Provider request failed: ${response.status}`);
      }

      const json = await response.json() as {
        choices?: Array<{ message?: { content?: string } }>;
      };

      return {
        text: json.choices?.[0]?.message?.content ?? "",
        mode: "provider"
      };
    }
  };
}
