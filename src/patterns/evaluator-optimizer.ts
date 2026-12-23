
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const model = google('gemini-3.5-flash-lite');

const MAX_ITERATIONS = 3;
const QUALITY_THRESHOLD = 8;

export async function runEvaluatorOptimizer(task: string) {
  console.log('\n===== EVALUATOR-OPTIMIZER PATTERN =====');

  // STEP 1: Generate the initial response
  console.log('\nStep 1: Generating initial response...');

  const initialResult = await generateText({
    model,
    prompt: `
You are an expert content generator.

Complete the following task with accurate, clear,
well-organized and useful information.

Provide a complete answer with a proper beginning,
all necessary details, and a meaningful conclusion.

Do not stop in the middle of a sentence or section.

Task: ${task}
`,
    maxOutputTokens: 1200,
  });

  let currentOutput = initialResult.text;
  let currentFinishReason = initialResult.finishReason;

  console.log('\nInitial Response:');
  console.log(currentOutput);
  console.log('Initial finish reason:', currentFinishReason);

  let accepted = false;
  let completedIterations = 0;

  // STEP 2: Evaluate and improve the response
  for (let iteration = 1; iteration <= MAX_ITERATIONS; iteration++) {
    completedIterations = iteration;

    console.log(`\n===== ITERATION ${iteration} =====`);

    console.log('\nStep 2: Evaluating response...');

    const evaluation = await generateText({
      model,
      prompt: `
You are a strict quality evaluator.

Evaluate the response based on:
1. Accuracy
2. Clarity
3. Completeness
4. Organization

IMPORTANT COMPLETENESS RULES:
- Check whether the response answers the entire task.
- Check whether it ends naturally.
- Check whether any sentence or section is unfinished.
- Check whether the response contains a meaningful conclusion when appropriate.
- If the response is truncated or incomplete, COMPLETE must be NO.
- If the response is incomplete, the score must be below ${QUALITY_THRESHOLD}.

Return your evaluation using EXACTLY this format:

COMPLETE: YES or NO
SCORE: <number from 1 to 10>
FEEDBACK: <specific improvements needed, or None>

Task:
${task}

Response:
${currentOutput}
`,
      maxOutputTokens: 350,
    });

    console.log('\nEvaluation:');
    console.log(evaluation.text);

    if (evaluation.finishReason === 'length') {
      throw new Error('Evaluator response was truncated.');
    }

    // Extract completeness status
    const completeMatch = evaluation.text.match(
      /COMPLETE:\s*(YES|NO)/i
    );

    if (!completeMatch) {
      throw new Error('Evaluator did not return a valid completeness status.');
    }

    const isComplete =
      completeMatch[1]?.toUpperCase() === 'YES' &&
      currentFinishReason !== 'length';

    // Extract quality score
    const scoreMatch = evaluation.text.match(
      /SCORE:\s*(\d+(?:\.\d+)?)/i
    );

    if (!scoreMatch) {
      throw new Error('Evaluator did not return a valid score.');
    }

    const score = Number(scoreMatch[1]);

    if (
      !Number.isFinite(score) ||
      score < 1 ||
      score > 10
    ) {
      throw new Error('Evaluator returned an invalid score.');
    }

    console.log('\nQuality Score:', score, '/ 10');
    console.log('Response Complete:', isComplete ? 'YES' : 'NO');

    // Accept only if both conditions are satisfied
    if (score >= QUALITY_THRESHOLD && isComplete) {
      console.log('\nQuality threshold reached!');
      accepted = true;
      break;
    }

    console.log('\nResponse needs further improvement.');

    // STEP 3: Optimize the response
    if (iteration < MAX_ITERATIONS) {
      console.log('\nStep 3: Optimizing response...');

      const optimizedResult = await generateText({
        model,
        prompt: `
You are an expert response optimizer.

Improve the response using the evaluator's feedback.

Requirements:
1. Address every weakness identified by the evaluator.
2. Complete any unfinished sentences or sections.
3. Add missing information required by the original task.
4. Improve clarity, accuracy and organization.
5. Include a meaningful conclusion when appropriate.
6. Return a complete answer.
7. Do not explain the changes you made.

Original task:
${task}

Previous response:
${currentOutput}

Evaluator feedback:
${evaluation.text}

Return only the improved response.
`,
        maxOutputTokens: 1500,
      });

      if (!optimizedResult.text.trim()) {
        throw new Error('Optimizer returned an empty response.');
      }

      currentOutput = optimizedResult.text;
      currentFinishReason = optimizedResult.finishReason;

      console.log('\nOptimized response:');
      console.log(currentOutput);
      console.log('Optimization finish reason:', currentFinishReason);
    } else {
      console.log('\nMaximum iterations reached.');
    }
  }

  // STEP 4: Display the final result
  console.log('\n===== FINAL IMPROVED RESPONSE =====');
  console.log(currentOutput);

  console.log('\nTotal evaluation iterations:', completedIterations);

  if (accepted) {
    console.log('\nFinal Status: ACCEPTED');
  } else {
    console.log('\nFinal Status: NOT ACCEPTED');
    console.log('The response did not meet all quality requirements.');
  }

  console.log('\nEvaluator-Optimizer pattern completed successfully!');

  return currentOutput;
}
