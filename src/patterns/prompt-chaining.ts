
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const model = google('gemini-3.5-flash-lite');

export async function runPromptChaining(topic: string) {
  console.log('\n===== PROMPT CHAINING =====');

  // STEP 1: Research the topic
  console.log('\nStep 1: Researching the topic...');

  const research = await generateText({
    model,
    prompt: `
Provide a detailed and complete explanation of the following topic.

Cover:
1. Definition
2. Important concepts
3. Types or categories
4. How it works
5. Real-world applications
6. Advantages and limitations
7. Examples

Topic: ${topic}

Write in clear, structured language.
Complete every section. Do not stop in the middle of a sentence.
`,
    maxOutputTokens: 3000,
  });

  console.log('\nResearch finish reason:', research.finishReason);

  if (research.finishReason === 'length') {
    console.warn('\nWarning: Research reached the output token limit.');
  }

  console.log('\nResearch Output:');
  console.log(research.text);

  // STEP 2: Summarize the research
  console.log('\nStep 2: Summarizing the research...');

  const summary = await generateText({
    model,
    prompt: `
Based on the research below, create a complete summary.

Requirements:
- Include the most important information.
- Use 8 clear bullet points.
- Preserve important facts and concepts.
- Avoid repeating information.
- Write complete sentences.

Research:
${research.text}
`,
    maxOutputTokens: 800,
  });

  console.log('\nSummary finish reason:', summary.finishReason);

  if (summary.finishReason === 'length') {
    console.warn('\nWarning: Summary reached the output token limit.');
  }

  console.log('\nFinal Summary:');
  console.log(summary.text);

  console.log('\nPrompt Chaining completed successfully!');

  return summary.text;
}
