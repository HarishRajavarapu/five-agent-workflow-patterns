
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const model = google('gemini-3.5-flash-lite');

export async function runParallelization(topic: string) {
  console.log('\n===== PARALLELIZATION PATTERN =====');

  console.log('\nExecuting three independent tasks simultaneously...');

  // Task 1: Explain the topic
  const task1 = generateText({
    model,
    prompt: `
Explain ${topic} in simple terms.

Include:
1. Definition
2. Important concepts
3. How it works
4. A simple example

Use clear headings and complete sentences.
`,
    maxOutputTokens: 700,
  });

  // Task 2: Identify advantages and disadvantages
  const task2 = generateText({
    model,
    prompt: `
Identify the major advantages and disadvantages of ${topic}.

Present them in two separate sections:
1. Advantages
2. Disadvantages

Include at least five points in each section.
Explain each point briefly using complete sentences.
`,
    maxOutputTokens: 700,
  });

  // Task 3: Identify real-world applications
  const task3 = generateText({
    model,
    prompt: `
Describe at least five real-world applications of ${topic}.

For each application:
1. Give its name.
2. Explain how it is used.
3. Provide a practical example.

Use clear headings and complete sentences.
`,
    maxOutputTokens: 1200,
  });

  // Execute all three tasks concurrently
  const results = await Promise.all([task1, task2, task3]);

  // Display Task 1
  console.log('\n===== TASK 1: EXPLANATION =====');
  console.log('Finish reason:', results[0].finishReason);
  console.log(results[0].text);

  // Display Task 2
  console.log('\n===== TASK 2: ADVANTAGES AND DISADVANTAGES =====');
  console.log('Finish reason:', results[1].finishReason);
  console.log(results[1].text);

  // Display Task 3
  console.log('\n===== TASK 3: REAL-WORLD APPLICATIONS =====');
  console.log('Finish reason:', results[2].finishReason);
  console.log(results[2].text);

  // Check for incomplete outputs
  results.forEach((result, index) => {
    if (result.finishReason === 'length') {
      console.warn(
        `Warning: Task ${index + 1} reached the output token limit.`
      );
    }
  });

  console.log('\nAll parallel tasks completed successfully!');
  console.log('\nParallelization completed successfully!');

  return results.map((result) => result.text);
}
