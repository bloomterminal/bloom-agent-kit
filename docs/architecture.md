# Architecture

Bloom Agent Kit demonstrates a public-safe DeFAI agent flow:

```txt
intent -> planner -> risk verifier -> simulated execution -> report
```

The repo is organized around small modules so each stage can be inspected, replaced, or tested independently.

It does not include production Bloom Terminal execution infrastructure.
