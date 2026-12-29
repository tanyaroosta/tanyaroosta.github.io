# RAG system design and evaluation checklist

A component-level diagnostic guide for retrieval, evidence and generated answers.

Educational template; tailor thresholds and permissions to your workload.

## Ingestion

- [ ] Define trusted sources, ownership, refresh cadence and document version.
- [ ] Use appropriate chunk boundaries, metadata and access labels; check extraction quality.

## Retrieval

- [ ] Measure recall@k, MRR or nDCG on labeled queries; segment by query type.
- [ ] Test lexical, semantic and hybrid retrieval baselines before tuning reranking.
- [ ] Enforce source authorization at retrieval time; test cross-user isolation.

## Generation

- [ ] Require evidence identifiers for verifiable claims; define unsupported-answer behavior.
- [ ] Measure completeness, supported/contradicted claims and citation coverage separately.
- [ ] Compare hallucination and retrieval errors; test absent/stale/conflicting sources.

## Operations

- [ ] Track retrieval p95, generation p95, evidence hit rate, index freshness and token spend.
- [ ] Maintain a regression dataset for recurring failure modes.
