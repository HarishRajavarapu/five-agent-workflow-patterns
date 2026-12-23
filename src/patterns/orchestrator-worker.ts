
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const model = google('gemini-3.5-flash-lite');

export async function runOrchestratorWorker(topic: string) {
  console.log('\n===== ORCHESTRATOR-WORKER PATTERN =====');

  // STEP 1: Orchestrator creates independent subtasks
  console.log('\nStep 1: Orchestrator is creating subtasks...');

  const planning = await generateText({
    model,
    prompt: `
You are an AI task orchestrator.

Break the following research task into exactly three independent subtasks.

Requirements:
- Each subtask must cover a different aspect of the topic.
- Each subtask must be clear and specific.
- Return exactly three numbered subtasks.
- Use this format:
  1. First subtask
  2. Second subtask
  3. Third subtask
- Do not provide the answers.

Topic: ${topic}
`,
    maxOutputTokens: 400,
  });

  console.log('\nOrchestrator Plan:');
  console.log(planning.text);
  console.log('Planning finish reason:', planning.finishReason);

  if (planning.finishReason === 'length') {
    throw new Error('Orchestrator planning reached the token limit.');
  }

  // STEP 2: Extract the subtasks
  const subtasks = planning.text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^\d+[\.\)]\s/.test(line));

  if (subtasks.length !== 3) {
    throw new Error(
      `Expected 3 subtasks, but received ${subtasks.length}. Please try again.`
    );
  }

  // STEP 3: Assign tasks to specialized workers
  console.log('\nStep 2: Assigning tasks to workers...');

  const worker1 = generateText({
    model,
    prompt: `
You are Worker 1, a research specialist.

Complete the following assigned task with accurate and detailed information.

Assigned task:
${subtasks[0]}

Main topic: ${topic}

Use clear headings and complete sentences.
Keep your response concise. Provide only 4 to 5 important bullet points. Avoid lengthy explanations.
`,
    maxOutputTokens: 700,
  });

  const worker2 = generateText({
    model,
    prompt: `
You are Worker 2, a research specialist.

Complete the following assigned task with accurate and detailed information.

Assigned task:
${subtasks[1]}

Main topic: ${topic}

Use clear headings and complete sentences.
`,
    maxOutputTokens: 2500,
  });

  const worker3 = generateText({
    model,
    prompt: `
You are Worker 3, a research specialist.

Complete the following assigned task with accurate and detailed information.

Assigned task:
${subtasks[2]}

Main topic: ${topic}

Use clear headings and complete sentences.
`,
    maxOutputTokens: 2500,
  });

  // STEP 4: Execute worker tasks concurrently
  console.log('\nStep 3: Workers are executing their tasks...');

  const workerResults = await Promise.all([
    worker1,
    worker2,
    worker3,
  ]);

  console.log('\nAll workers completed their tasks.');

  workerResults.forEach((result, index) => {
    console.log(
      `Worker ${index + 1} finish reason:`,
      result.finishReason
    );

    if (result.finishReason === 'length') {
      console.warn(
        `Warning: Worker ${index + 1} reached the output token limit.`
      );
    }
  });

  // STEP 5: Orchestrator combines worker outputs
  console.log('\nStep 4: Orchestrator is combining the results...');

  const finalReport = await generateText({
    model,
    prompt: `
You are the main orchestrator.

Create a complete and well-organized research report about ${topic}.

Use the following worker research outputs:

WORKER 1:
${workerResults[0].text}

WORKER 2:
${workerResults[1].text}

WORKER 3:
${workerResults[2].text}

Requirements:
- Include a meaningful introduction.
- Organize the research using appropriate headings.
- Combine related information.
- Preserve important details from all three workers.
- Avoid unnecessary repetition.
- Include a conclusion.
- Write complete sentences.
`,
    maxOutputTokens: 2000,
  });

  console.log('\n===== FINAL RESEARCH REPORT =====');
  console.log('Report finish reason:', finalReport.finishReason);
  console.log(finalReport.text);

  if (finalReport.finishReason === 'length') {
    console.warn('\nWarning: Final report reached the output token limit.');
  }

  console.log('\nOrchestrator-Worker pattern completed successfully!');

  return finalReport.text;
}
