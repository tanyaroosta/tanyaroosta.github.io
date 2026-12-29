# Model and hardware selection rubric

A decision framework for capability, resource feasibility, and cost at target service levels.

Educational template; tailor thresholds and permissions to your workload.

## Hard constraints

- [ ] Identify task, allowed data handling, use rights and model licensing.
- [ ] Define minimum accuracy, safety, p95 first-token and end-to-end latency.
- [ ] Estimate weights, KV cache, runtime overhead and per-device memory.

## Candidate scoring

- [ ] Measure quality by workload slice, uncertainty, robustness and policy compliance.
- [ ] Benchmark identical prompt/output distributions, batch settings, software and dtype.
- [ ] Compare throughput at SLO and memory, interconnect, dtype/kernel support.
- [ ] Calculate cost per successful request at realistic utilization.

## Decision

- [ ] Reject any candidate that fails a hard constraint before weighted comparison.
- [ ] Test failover, retry behavior, logging, rollback and operational ownership.
- [ ] Document benchmark assumptions, configuration, evidence and next review trigger.
