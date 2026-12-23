# Five Agent Workflow Patterns

A TypeScript-based implementation of five foundational AI agent workflow patterns using the Vercel AI SDK and Google Gemini.

This project demonstrates how different agent workflow architectures can solve problems through sequential processing, intelligent routing, parallel execution, dynamic task delegation, and iterative evaluation.

The patterns are implemented directly using LLM API calls and TypeScript logic, without using agent orchestration frameworks.

## Project Objectives

- Understand the architecture of foundational AI agent workflow patterns.
- Implement each pattern from scratch using TypeScript.
- Integrate Google Gemini through the Vercel AI SDK.
- Explore different approaches to coordinating LLM tasks.
- Compare the advantages and limitations of different workflow architectures.

## Implemented Patterns

### 1. Prompt Chaining

Breaks a complex task into sequential steps. The output of one LLM call becomes the input to the next.

**Workflow:**

Research → Summarization → Final Output

### 2. Routing

Classifies an incoming request and directs it to the appropriate processing path.

**Workflow:**

User Input → Classification → Route Selection → Specialized Response

### 3. Parallelization

Executes multiple independent LLM tasks concurrently and collects their results.

**Workflow:**

Input → Task 1 + Task 2 + Task 3 → Combined Results

### 4. Orchestrator-Worker

Uses an orchestrator to dynamically divide a complex task into smaller subtasks, assigns them to workers, and combines their outputs.

**Workflow:**

Input → Orchestrator → Worker Tasks → Result Synthesis

### 5. Evaluator-Optimizer

Uses an evaluation loop to assess generated output and improve it based on feedback until the quality requirements are met or the iteration limit is reached.

**Workflow:**

Initial Output → Evaluation → Feedback → Optimization → Final Output

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Application development |
| Node.js | JavaScript runtime |
| Vercel AI SDK | LLM communication |
| Google Gemini | Language model |
| dotenv | Environment variable management |
| npm | Package management |
| Git & GitHub | Version control and hosting |

## Project Structure

```text
five-agent-workflow-patterns/
├── src/
│   ├── patterns/
│   │   ├── prompt-chaining.ts
│   │   ├── routing.ts
│   │   ├── parallelization.ts
│   │   ├── orchestrator-worker.ts
│   │   └── evaluator-optimizer.ts
│   └── index.ts
├── docs/
├── screenshots/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js
- npm
- Git
- A Google Gemini API key

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/five-agent-workflow-patterns.git
```

### 2. Navigate to the project directory

```bash
cd five-agent-workflow-patterns
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

Add your Gemini API key:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
```

Replace the placeholder with your own API key.

**Important:** Never commit your `.env` file or publish your API key.

### 5. Build the project

```bash
npm run build
```

## Running the Patterns

Run each pattern independently using the following commands:

| Pattern | Command |
|---|---|
| Prompt Chaining | `npm run dev -- prompt-chaining` |
| Routing | `npm run dev -- routing` |
| Parallelization | `npm run dev -- parallelization` |
| Orchestrator-Worker | `npm run dev -- orchestrator-worker` |
| Evaluator-Optimizer | `npm run dev -- evaluator-optimizer` |

### Run the compiled application

After building:

```bash
npm start -- routing
```

The application accepts one pattern name at a time.

## Implementation Approach

The project uses direct LLM API calls through the Vercel AI SDK.

TypeScript controls the workflow logic:

- Sequential execution for prompt chaining.
- Conditional branching for routing.
- Promise-based concurrent execution for parallelization.
- Dynamic task decomposition and worker coordination for orchestrator-worker.
- Evaluation, feedback parsing, and iterative refinement for evaluator-optimizer.

No external agent orchestration framework is used.

## Screenshots

Execution screenshots for all five patterns will be added in the `screenshots/` directory.

## Learning Outcomes

Through this implementation, the project explores:

- Foundational AI agent architecture patterns.
- LLM integration using the Vercel AI SDK.
- Prompt design and structured output handling.
- Asynchronous programming with TypeScript.
- Concurrent execution using `Promise.all()`.
- Dynamic task decomposition.
- Evaluation and iterative response improvement.
- Error handling and output validation.

## Limitations

- The application depends on the availability of the Google Gemini API.
- API rate limits and free-tier quotas may affect execution.
- Output quality depends on the selected model and prompts.
- LLM-generated classifications, plans, and evaluations require validation.
- Parallel execution can increase simultaneous API requests.

## Future Improvements

- Add configurable user inputs instead of fixed example prompts.
- Improve structured output validation.
- Add automated tests.
- Add execution metrics and token usage tracking.
- Introduce configurable model selection.
- Improve error handling and retry mechanisms.

## License

This project is currently intended for educational and learning purposes. A license can be added before public release.

