# Reflection: Five Agent Workflow Patterns

## 1. Introduction

As part of this project, I implemented five foundational AI agent workflow patterns using TypeScript, the Vercel AI SDK, and Google Gemini.

The objective was to understand how different workflow architectures coordinate language model calls to solve tasks. Each pattern demonstrates a different approach to task execution, decision-making, and output generation.

## 2. Key Learnings

### Prompt Chaining

I learned how a complex task can be divided into sequential stages, where the output from one LLM call becomes the input for the next.

This pattern is useful when a task requires multiple dependent processing steps.

### Routing

I learned how an LLM can classify an incoming request and how application logic can use that classification to select an appropriate processing path.

This demonstrated the importance of combining model-based classification with code-level validation and conditional branching.

### Parallelization

I learned how independent tasks can execute concurrently using JavaScript's `Promise.all()`.

This approach can reduce overall execution time when tasks do not depend on one another. However, it can also increase simultaneous API usage.

### Orchestrator-Worker

I learned how an orchestrator can break a complex task into smaller subtasks and delegate them to independent workers.

The worker outputs can then be combined into a final result. This pattern demonstrated dynamic task decomposition and coordination.

### Evaluator-Optimizer

I learned how an initial response can be evaluated against quality requirements and improved through feedback.

The implementation also demonstrated the importance of checking both response quality and completeness rather than relying only on a numerical score.

## 3. Comparison of the Patterns

| Pattern | Main Approach | Key Advantage |
|---|---|---|
| Prompt Chaining | Sequential execution | Handles dependent tasks |
| Routing | Conditional execution | Selects specialized processing paths |
| Parallelization | Concurrent execution | Processes independent tasks simultaneously |
| Orchestrator-Worker | Task decomposition and delegation | Handles complex tasks through smaller subtasks |
| Evaluator-Optimizer | Evaluation and refinement | Improves output through feedback |

## 4. Challenges Faced

### Output Truncation

Some generated responses were incomplete because of output token limits.

I addressed this by adjusting output token limits, checking the model's finish reason, and adding warnings or validation where appropriate.

### Structured Output Parsing

The routing and orchestrator-worker patterns required extracting meaningful information from model-generated text.

I learned that model outputs should be validated before using them in application logic.

### API Availability and Rate Limits

During parallel execution, temporary provider capacity errors occurred.

Retrying after a short interval allowed the requests to complete. This highlighted the importance of considering API availability and rate limits when designing concurrent workflows.

### Evaluation Reliability

The evaluator-optimizer pattern initially highlighted a limitation of relying only on a numerical quality score.

I improved the implementation by checking response completeness separately from the evaluation score.

## 5. Technical Skills Developed

- TypeScript and asynchronous programming.
- LLM integration using the Vercel AI SDK.
- Prompt engineering.
- Sequential and concurrent execution.
- Conditional branching and validation.
- Dynamic task decomposition.
- Error handling and output completeness checks.
- Working with external AI APIs.

## 6. Architectural Observations

Each pattern addresses a different workflow requirement.

- Prompt chaining is suitable for tasks with dependent stages.
- Routing is useful when different inputs require different handling.
- Parallelization is effective for independent subtasks.
- Orchestrator-worker is useful when complex tasks need dynamic decomposition.
- Evaluator-optimizer is appropriate when generated output needs iterative quality improvement.

No single pattern is ideal for every situation. The architecture should be selected according to task dependencies, complexity, latency, API usage, and quality requirements.

## 7. Conclusion

Implementing these five patterns provided practical experience with foundational AI agent workflow architectures.

The project helped me understand that building AI agents involves more than sending prompts to a language model. It also requires designing the execution flow, managing dependencies, validating outputs, coordinating tasks, and handling failures.

This implementation strengthened my understanding of how LLM-powered applications can be structured using ordinary programming logic without relying on agent orchestration frameworks.