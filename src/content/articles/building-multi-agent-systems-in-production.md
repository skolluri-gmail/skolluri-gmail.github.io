---
title: "What I Learned Building Multi-Agent Systems in Production"
summary: "Practical lessons on orchestration, contracts and failure handling, for teams moving from single-model AI features to multi-agent systems in production."
topic: ai
kind: essay
pubDate: 2026-12-04
---

As an engineering leader, I’ve found that working with AI systems isn’t just about strategy. It requires staying close to the implementation, because the gap between design and reality is too wide otherwise.

This write-up is for engineers and leaders moving from single-model AI features to multi-agent systems in production. It draws on my experience leading and building a pipeline that combined AI agents, external services, and asynchronous orchestration to analyze documents.

The biggest lesson:

> **Multi-agent systems are not just an AI problem. They are a distributed systems problem, with probabilistic behavior layered on top.**

## A Typical System at a Glance

Many multi-agent pipelines can be described in layers:

| Layer | Responsibility |
|---|---|
| Ingestion | Accepts requests, documents, and metadata |
| Orchestration | Drives work through each stage |
| Agents | Extract and interpret information using AI models |
| External services | Verify, score, or enrich the results |
| Persistence | Stores structured data and raw outputs |
| API | Presents a clean view of results to clients |

The agents are just one piece. The system around them determines whether they succeed or fail.

## 1. Agents Are Not Magic

When you deploy an agent, you are really deploying a component that:

- depends on remote services
- produces non-deterministic output
- has variable latency and many ways to fail

The familiar distributed systems practices all apply: retries, circuit breakers, idempotency, and observability.

**Key lesson:** Your orchestration layer matters more than your prompts. A slightly imperfect agent wrapped in strong retries, fallbacks, and state tracking will usually outperform a perfectly prompted agent with no guardrails.

## 2. Make the State Machine Explicit

Most multi-agent pipelines want to become a state machine. Don’t fight it.

For example:

```text
queued → extracting → extracted → normalized → verified → completed

Any in-progress stage can also move to: failed
```

This gives you:

- **Observability:** you know exactly where work is stuck
- **Restartability:** you can resume from a given stage
- **Partial results:** you can show what succeeded
- **Clearer APIs:** clients don’t have to guess what is happening

**Hard rule:** Never let empty fields imply state. A missing value could mean “not started,” “failed,” or “nothing found.” Say which one it is.

## 3. Treat Agent Boundaries as API Contracts

Each agent is effectively a service. For each one, define:

- an input schema
- an output schema
- what happens when it fails

One of the biggest problems we saw was output structure drifting as inputs varied.

The fix is to define a strict output schema and always return it. When a value is unavailable, include the field and set it to null instead of leaving it out. This also makes it much easier to swap a live agent for saved sample output during development and testing.

## 4. Parallelism Is Easy to Add and Hard to Reason About

Running agents in parallel sounds simple. It introduces:

- partial completion
- race conditions on shared state
- hidden ordering dependencies

**What worked:** collect the results, validate them, then write once.

**What didn’t:** letting each agent write to shared state on its own.

Parallelism can increase throughput, but it also makes the system considerably more complex.

## 5. Be Strict About Data Shapes Between Services

Many of the real failures had nothing to do with the model. They were data contract problems:

- data nested slightly differently than expected, causing silent failures
- inconsistent response formats, breaking later stages
- unexpected or overlooked fields, so values were stored incorrectly

To prevent this:

- build a thin client for each service
- keep request building and response parsing inside that client
- validate at the boundary and fail fast

For services you don’t control, build around what they actually return, not what you wish they returned.

## 6. Expect Extraction to Be Fragile

Pulling information out of documents was where most of our failures happened:

- missing documents
- corrupted files
- unexpected output
- model timeouts

Many of these come from inputs and dependencies, not bugs in your code, so design for them.

What helped:

- checking documents before processing them
- storing both the raw and the cleaned-up output
- handling failures one document at a time

Don’t fail the whole pipeline if you can still deliver something useful.

## 7. Keep External Results Unchanged

When an external service returns a result, store it exactly as received. Don’t reshape, merge, or reinterpret the stored copy.

This helps with:

- **Auditability,** which is critical in regulated and financial workflows
- **Debugging,** so you can trace an issue months later
- **Schema changes,** because you can reprocess the original data

Do your transformations on copies or when serving the data.

## 8. Give Every Field a Clear Owner

When several services produce similar values, such as different kinds of scores, ambiguous field names cause lasting confusion.

For every field, document:

- which service produces it
- what it describes (a person, a document, a company, and so on)
- what it means

**Lesson:** If ownership isn’t clear, don’t populate the field.

## 9. The API Response Is a View, Not a Database Dump

A good API:

- combines related data from multiple sources
- hides how the data is stored
- is shaped around what the client needs

**Key idea:** Storage is for correctness. APIs are for usability.

## 10. Test the Failure Paths

Unit tests alone won’t catch the most important problems, which tend to appear at service boundaries, during state transitions, and in partial failures.

What worked:

- tests built from saved, realistic service responses
- a way to run the pipeline locally while skipping slow or costly steps
- checks after every stage
- deliberately injected failures

If you’re not testing failure paths, you’re not testing the system.

## 11. Make Background Failures Visible

Asynchronous pipelines can easily fail silently. You need:

- an explicit `failed` state
- error messages a person can understand
- structured logs with context
- error handling around every external call

**Try this:** simulate a failure. Can you clearly see what happened from the state and the logs? If not, the system isn’t ready for production.

## 12. Async Doesn’t Guarantee Concurrency

Writing asynchronous code doesn’t mean work actually runs concurrently. A single blocking agent call can stall everything else sharing the same event loop.

- **In the near term:** move blocking work off the event loop, for example into a separate thread or process.
- **As you scale:** use a job queue with dedicated workers.

Running something as a background task isn’t enough by itself. Know which parts of your stack are truly non-blocking.

## Common Anti-Patterns

- Perfecting prompts before building orchestration
- Letting agents write directly to shared state
- Inferring pipeline state from empty fields
- Assuming async means scalable
- Treating external service contracts as flexible

## What Surprised Me Most

It wasn’t the agents. It was where things actually broke.

Most failures came from missing or malformed data, mismatched contracts, and partially completed runs, more than from model quality.

That changed how I think about AI systems:

> **Reliability beats intelligence in production.**

## Why It Pays Off

Investing in system design, not only agent tuning, helps teams:

- reduce manual effort
- turn work around faster
- keep a record that can be audited
- deliver partial results instead of losing an entire run

## Closing: Build the Plumbing First

The most appealing part of multi-agent systems is the agents. The hardest and most important part is everything around them: state machines, contracts, failure handling, observability, and testing.

**Final takeaway:** In production AI systems, intelligence is not enough. Reliability is essential.

> **The difference between a demo and a product isn’t just the model. It’s the plumbing.**
