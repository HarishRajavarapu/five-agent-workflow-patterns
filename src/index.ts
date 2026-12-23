
import 'dotenv/config';

import { runPromptChaining } from './patterns/prompt-chaining.js';
import { runRouting } from './patterns/routing.js';
import { runParallelization } from './patterns/parallelization.js';
import { runOrchestratorWorker } from './patterns/orchestrator-worker.js';
import { runEvaluatorOptimizer } from './patterns/evaluator-optimizer.js';

async function main() {
  const pattern = process.argv[2]?.toLowerCase();

  try {
    console.log('\n======================================');
    console.log('     FIVE AGENT WORKFLOW PATTERNS');
    console.log('======================================');

    switch (pattern) {
      case 'prompt-chaining':
        await runPromptChaining(
          'Artificial Intelligence'
        );
        break;

      case 'routing':
        await runRouting(
          'Explain how machine learning works.'
        );
        break;

      case 'parallelization':
        await runParallelization(
          'Artificial Intelligence'
        );
        break;

      case 'orchestrator-worker':
        await runOrchestratorWorker(
          'Artificial Intelligence'
        );
        break;

      case 'evaluator-optimizer':
        await runEvaluatorOptimizer(
          'Explain Artificial Intelligence to a beginner with examples.'
        );
        break;

      default:
        console.log('\nPlease select a valid pattern:');
        console.log('1. prompt-chaining');
        console.log('2. routing');
        console.log('3. parallelization');
        console.log('4. orchestrator-worker');
        console.log('5. evaluator-optimizer');
        console.log('\nExample: npm run dev -- routing');
        process.exitCode = 1;
        return;
    }

    console.log('\nPattern execution completed successfully!');
  } catch (error) {
    console.error('\nPattern execution failed.');

    if (error instanceof Error) {
      console.error('Error:', error.message);
    } else {
      console.error(error);
    }

    process.exitCode = 1;
  }
}

main();
