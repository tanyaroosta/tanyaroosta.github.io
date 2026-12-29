# GPU sizing and inference benchmark worksheet

A practical worksheet for weights, KV cache, per-device overhead and measured inference capacity.

Educational template; tailor thresholds and permissions to your workload.

## Record configuration

- [ ] Parameters P, weight precision b_w, actual checkpoint bytes, resident layers.
- [ ] Layer count L, KV heads G, head dimension d, cache precision b_kv, context T, concurrency B.
- [ ] Device usable memory, interconnect, runtime, TP/PP/replica strategy.

## Calculate

- [ ] Weight ideal bytes = P × b_w. Convert to GB and GiB explicitly.
- [ ] Uniform decoder KV bytes = 2 × B × L × T × G × d × b_kv.
- [ ] Add measured workspace/allocator reservations and operating headroom.
- [ ] Confirm per-device placement and replicated state rather than ideal division.

## Test

- [ ] Sweep input and output lengths, concurrent users and batch limits.
- [ ] Record p50/p95/p99 TTFT, TPOT, end-to-end latency, throughput, memory and errors.
- [ ] Load test overload/backpressure, warm-up, failover and rollback.
- [ ] Set capacity from p95 SLO and memory headroom, not the maximum sustainable load alone.
