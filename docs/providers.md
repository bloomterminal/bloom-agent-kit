# Providers

Bloom Agent Kit ships with a mock provider.

Provider-compatible adapters can be added later, but should preserve the same workflow boundary:

```txt
intent -> planner -> risk verifier -> execution simulator -> report
```

Do not commit provider API keys.
