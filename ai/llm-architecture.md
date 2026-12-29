# LLM architecture comparison guide

A reference checklist for attention, MoE, SSM, and deployment trade-offs.

Educational template; tailor thresholds and permissions to your workload.

## Architecture

- [ ] Inspect query head count, KV head count, head width and layer count.
- [ ] Identify dense/windowed/sparse attention; check max context and positional encoding.
- [ ] For MoE, distinguish total parameters, active parameters and expert residency.
- [ ] For hybrid models, count attention and recurrent layers separately.

## Measurements

- [ ] Estimate per-token and per-sequence cache for the actual architecture.
- [ ] Benchmark prefill and decode across context lengths and batch sizes.
- [ ] Evaluate retrieval, reasoning and quality at target context lengths.
- [ ] Document kernel/server version and exact device configuration.
