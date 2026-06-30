# Bloom Agent Kit

Bloom Agent Kit is a public DeFAI orchestration scaffold for AI-native capital workflows.

It is not a trading bot, not a wallet execution engine, and not the production Bloom Terminal backend. It is a developer framework for composing financial-agent workflows into observable pipelines:

```txt
intent -> planner -> risk verifier -> execution simulator -> final report
```

The goal is to make the agent layer inspectable, configurable, and safe to experiment with. A developer can run the same workflow with deterministic mocks today, and later wire compatible model providers or local runtimes without changing the orchestration shape.

Bloom Agent Kit is the open R&D surface behind the same systems philosophy as Bloom Terminal: agents should not just answer questions. They should understand intent, plan actions, check risk, simulate execution, and produce clear receipts before any capital moves.

## Status

This repository is an early technical scaffold.

It is suitable for experiments, demos, architecture review, mock DeFAI workflows, and local agent orchestration tests.

Current maturity: strong prototype.

What works now:

- Fixed orchestration pipeline.
- Adaptive workflow mode with a bounded planner.
- Provider abstraction for mock and OpenAI-compatible providers.
- Streaming CLI traces.
- Per-run timing summaries.
- Studio UI for visualizing agent traces locally.
- Mock DeFi adapters for Aave, Morpho, wallets, and tokenized markets.
- Access-list style context gating in adaptive mode.
- Public-safe examples with no real wallet signing.
- Deterministic mock mode for demos and screenshots.

What is not done yet:

- Real wallet execution.
- Production Bloom Terminal backend integration.
- Formal eval harness across financial-agent tasks.
- Parallel branch execution.
- Tool-call isolation per worker.
- Long-term trace corpus and regression dashboard.
- Public benchmark claims.
- Real capital movement.

## Repository Layout

```txt
bloom-agent-kit/
  src/
    cli.ts                         CLI entrypoint
    config.ts                      provider/runtime config parsing
    runtime/
      orchestrator.ts              fixed/adaptive pipeline runtime
      intent-router.ts             prompt -> task type
      planner.ts                   task type -> candidate plan
      risk-verifier.ts             plan -> risk score and notes
      execution-simulator.ts       mock execution path
      finalizer.ts                 user-facing report
      context-gate.ts              bounded context access per worker
      metrics.ts                   timing summaries
      types.ts                     shared types
    providers/
      types.ts                     provider interface
      mock-provider.ts             deterministic mock provider
      openai-compatible.ts         optional provider-compatible adapter
    adapters/
      mock-aave.ts
      mock-morpho.ts
      mock-wallet.ts
      mock-tokenized-markets.ts
    pipelines/
      profiles.ts                  yield, rebalance, tokenized markets, risk review
    traces/
      trace-recorder.ts            observable workflow trace
  examples/
    mock.config.json
    yield-plan.json
    rebalance-plan.json
    tokenized-markets-plan.json
    risk-check-plan.json
  docs/
    architecture.md
    providers.md
    security.md
    examples.md
  studio/
    server.ts                      local Studio bridge
```

## Installation

Requirements:

- Node.js 20 or newer.
- No API key is required for mock mode.
- No wallet is required.
- No real funds are used.

```bash
npm install
```

## CLI Quick Start

Run the deterministic mock pipeline:

```bash
npm run demo
```

Inspect a config:

```bash
npm run doctor
```

List pipeline profiles:

```bash
npm run pipelines
```

Run fixed orchestration:

```bash
npm run run -- "Find the best yield path for 1,000 USDC." --pipeline yield --config examples/mock.config.json
```

Run adaptive orchestration:

```bash
npm run run -- "Review this DeFAI allocation for privacy and risk issues." --adaptive --pipeline risk-review --config examples/mock.config.json
```

Emit JSON:

```bash
npm run run -- "Create a tokenized markets watchlist." --pipeline tokenized-markets --config examples/mock.config.json --json
```

## Studio

Start the local Studio:

```bash
npm run studio
```

Default URL:

```txt
http://localhost:3955
```

The Studio exposes:

- deterministic demo runs
- prompt input
- pipeline selector
- trace timeline
- plan output
- risk panel
- simulated execution panel
- final report

Studio is local-only. It does not persist provider keys and does not execute real transactions.

## Provider Model

Provider references use this format:

```txt
provider/model-id
```

Minimal mock config:

```json
{
  "mode": "mock",
  "providers": {
    "mock": {
      "type": "mock"
    }
  },
  "models": {
    "router": "mock/router",
    "planner": "mock/planner",
    "risk": "mock/risk",
    "finalizer": "mock/finalizer"
  }
}
```

OpenAI-compatible provider shape:

```json
{
  "providers": {
    "gateway": {
      "type": "openai-compatible",
      "baseUrl": "https://provider.example/v1",
      "apiKey": "env:PROVIDER_API_KEY"
    }
  },
  "models": {
    "router": "gateway/small-router-model",
    "planner": "gateway/planner-model",
    "risk": "gateway/verifier-model",
    "finalizer": "gateway/final-model"
  }
}
```

## Execution Modes

### Fixed

Fixed mode is deterministic at the orchestration layer:

```txt
intent -> planner -> risk verifier -> execution simulator -> final report
```

It is useful for debugging, demos, and direct comparisons against a single-step baseline.

### Adaptive

Adaptive mode asks the planner to create a bounded task plan. Each planned step receives only the context admitted by its access list.

The planner output is intentionally constrained:

```txt
step id
worker id
objective
allowed context ids
expected artifact type
```

This is not a full autonomous agent loop. It is a bounded orchestration scaffold that makes financial-agent collaboration inspectable.

### Baseline

Baseline mode routes the prompt directly to the finalizer path. Use it to compare:

- latency
- number of workflow steps
- trace detail
- final answer quality
- failure modes

## Context Gating

Bloom Agent Kit treats context as an orchestration input, not a global blob.

In adaptive mode, each worker receives:

- the original task if allowed
- prior outputs if listed by the planner
- role-specific instructions
- no hidden global memory

This matters because financial-agent systems can leak task state between components if every worker sees everything. The kit makes those boundaries explicit so they can later become enforceable policies.

## Streaming and Observability

The CLI streams role activity by default:

```txt
[intent-router] yield_strategy
[planner] 4 candidate steps
[risk-verifier] low risk, score 82
[execution-simulator] simulated route only
[finalizer] report ready
```

For JSON output, use `--json`.

The Studio keeps the trace visible so users can watch the orchestration without reading every internal object.

## Security Notes

- Do not commit API keys.
- Use `env:NAME` references in config files.
- `.env` and `.env.*` are ignored.
- `node_modules` and build artifacts are ignored.
- The mock provider is recommended for screenshots, CI, and public demos.
- No real wallet signing is included.
- No real funds are moved.
- Do not use this repository to execute capital.

If a real API key was ever pasted in terminal history or a chat transcript, rotate it before publishing a public repository.

## Verification

Run the CLI smoke test:

```bash
npm run demo
```

Run the TypeScript check:

```bash
npm run typecheck
```

Run both:

```bash
npm run verify
```

## Roadmap

Near term:

- Add a formal eval harness.
- Add batch comparison: baseline vs fixed vs adaptive.
- Persist local traces for regression tests.
- Add LM Studio examples.
- Add explicit tool permissions.
- Add parallel worker branches.

Medium term:

- Learn routing policies from trace outcomes.
- Add model-pair calibration for planner/verifier compatibility.
- Add cost-aware planner objectives.
- Add benchmark dashboards.
- Add local-only privacy mode for sensitive runs.

Long term:

- Evolve policy maps automatically.
- Evolve planner policies automatically.
- Train a conductor model for task decomposition.
- Support hybrid local plus hosted execution.
- Publish reproducible benchmarks for DeFAI orchestration strategies.

## License

MIT

## Maintained By

Bloom Terminal
