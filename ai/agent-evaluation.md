# Agentic AI evaluation framework

A repeatable outcome, trajectory, policy and efficiency scorecard.

Educational template; tailor thresholds and permissions to your workload.

## Define tasks

- [ ] Version initial environment state, tool schemas, task goal and success predicate.
- [ ] Construct single-step, multi-step, ambiguous, missing-evidence and policy-sensitive cases.

## Run and log

- [ ] Repeat trials for each task with controlled model and tool versions.
- [ ] Record final state, tool calls, tool argument validity, authorization and stop reason.
- [ ] Capture time/cost/steps and recovery after injected failures.

## Score

- [ ] Report exact task success and partial progress independently.
- [ ] Compute per-task pass@k and pass^k with n≥k, macro-average across tasks.
- [ ] Track invalid call rate, unnecessary calls, unsafe action rate and destructive side effects.
- [ ] Report confidence intervals and category-level results; do not pool tasks arbitrarily.

## Release

- [ ] Set policy failures as separate hard gates; inspect high-severity errors.
- [ ] Compare quality at matched cost and latency. Preserve a held-out set.
