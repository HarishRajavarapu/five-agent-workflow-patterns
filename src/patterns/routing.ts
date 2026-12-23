
import { generateText } from 'ai';
import { google } from '@ai-sdk/google';

const model = google('gemini-3.5-flash-lite');

export async function runRouting(userInput: string) {
  console.log('\n===== ROUTING PATTERN =====');

  // STEP 1: Classify the incoming request
  console.log('\nStep 1: Analyzing user request...');

  const classification = await generateText({
    model,
    prompt: `
Classify the following user request into exactly ONE category:

TECHNICAL
BUSINESS
GENERAL

Rules:
- TECHNICAL: Programming, software, AI, ML, technology.
- BUSINESS: Marketing, finance, management, business strategy.
- GENERAL: Everyday questions and other topics.

Return only the category name.

User request: ${userInput}
`,
    maxOutputTokens: 20,
  });

  let route = classification.text.trim().toUpperCase();

  // Validate the classification result
  const validRoutes = ['TECHNICAL', 'BUSINESS', 'GENERAL'];

  if (!validRoutes.includes(route)) {
    console.warn('Invalid category returned. Using GENERAL.');
    route = 'GENERAL';
  }

  console.log('Selected route:', route);

  // STEP 2: Select the appropriate handler
  let handlerPrompt: string;

  switch (route) {
    case 'TECHNICAL':
      handlerPrompt = `
You are a technical expert.
Answer the user's question with clear technical explanations and examples.

Question: ${userInput}
`;
      break;

    case 'BUSINESS':
      handlerPrompt = `
You are a business expert.
Answer the user's question with practical business insights and examples.

Question: ${userInput}
`;
      break;

    default:
      handlerPrompt = `
You are a helpful general assistant.
Answer the user's question in simple and understandable language.

Question: ${userInput}
`;
      break;
  }

  // STEP 3: Generate the response using the selected handler
  console.log('\nStep 2: Executing selected handler...');

  const result = await generateText({
    model,
    prompt: handlerPrompt,
    maxOutputTokens: 1500,
  });

  console.log('\nFinal Response:');
  console.log(result.text);

  if (result.finishReason === 'length') {
    console.warn('\nWarning: Response reached the output token limit.');
  }

  console.log('\nRouting completed successfully!');

  return result.text;
}
