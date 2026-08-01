# ADR 0012: AI Platform Domain Package

## Status

Accepted

## Context

BRD ONE needs AI capabilities for retrieval-augmented answers, lead and churn scoring,
inventory allocation, forecasting, anomaly detection, next-best-action recommendations,
and executive KPI summaries. These capabilities must be reusable across applications
without hiding provider failures or returning fake success when credentials are missing.

## Decision

Create `@brd-one/domain-ai` as a source-exported workspace package following the
domain package structure used by `packages/domain-workshop`.

The package defines ports for:

- `LlmProvider`
- `EmbeddingProvider`
- `VectorStore`
- `AiRepository`
- `DomainEventPublisher`

Provider adapters are real HTTP clients:

- OpenAI uses `https://api.openai.com/v1/chat/completions` and `/v1/embeddings`
  with `OPENAI_API_KEY`.
- Anthropic uses `https://api.anthropic.com/v1/messages` with `ANTHROPIC_API_KEY`.
- Gemini uses `https://generativelanguage.googleapis.com` with
  `GOOGLE_GENERATIVE_AI_API_KEY`.

The provider router selects the chat provider from an explicit option or `AI_PROVIDER`.
If no provider is selected, OpenAI is the default. If Anthropic is selected for chat,
embeddings fall back to OpenAI because Anthropic does not expose an embeddings API.
Provider adapters return `Result` errors with `AppError` when credentials are absent,
HTTP requests fail, or response shapes are invalid.

Services validate all public inputs with Zod and return `Result<T, AppError>`.
Heuristic/statistical services can run offline without pretending to call an LLM.
LLM-backed services and explicitly enabled LLM enrichment return structured errors
when providers are not configured.

AI inference records are persisted through `AiRepository`; an in-memory repository is
provided for offline composition. AI domain events are registered for:

- `AiRagAnswered`
- `LeadScoreInferred`
- `ChurnScoreInferred`
- `AllocationSuggested`
- `AnomalyDetected`
- `ForecastGenerated`
- `RecommendationGenerated`

Model promotion is governed by a workflow with `draft -> evaluate -> approve -> production`
states.

## Consequences

- Applications can inject production providers, test doubles, repositories, and vector
  stores through stable domain ports.
- Missing API keys are visible operational failures, not fake successes.
- Deterministic services remain testable without network access.
- Future provider support can be added behind the same ports and router.
