# Production AI readiness checklist

A release-gate checklist covering quality, reliability, security, capacity and operations.

Educational template; tailor thresholds and permissions to your workload.

## Problem and design

- [ ] Define task, consumers, acceptance criteria, failure cost and human escalation.
- [ ] Document a simple baseline and compare it on representative evaluation data.
- [ ] Specify API contract, schema, dependency map and ownership.

## Data and models

- [ ] Version datasets, checkpoints, prompts, features, retrieval corpus and evaluation sets.
- [ ] Define data provenance, authorization, sensitive-data redaction, retention and deletion.
- [ ] Validate training/test separation and time-aware or user-aware splits.

## Quality and risk

- [ ] Set slice-level and task-level offline thresholds; include high-risk and adversarial cases.
- [ ] Test deterministic constraints, grounding, unsafe tool calls and error handling.
- [ ] Calibrate model judges against human labels and record disagreements.

## Serving

- [ ] Set latency SLO, throughput target, context cap, request budget and queue limits.
- [ ] Benchmark warm and cold starts, peak concurrency, GPU memory, and p95/p99.
- [ ] Use bounded retries, deadlines, backpressure and idempotency.

## Release and operations

- [ ] Run unit, integration, offline evaluation, load and security tests.
- [ ] Set canary thresholds, automated rollback and incident runbooks.
- [ ] Monitor drift, quality, cost, latency and errors with redacted traces; assign on-call owner.
