'use server';
/**
 * @fileOverview A Genkit flow for evaluating a player's answer against a correct answer in a Jeopardy-style game.
 *
 * - evaluatePlayerAnswer - A function that handles the evaluation process.
 * - EvaluatePlayerAnswerInput - The input type for the evaluatePlayerAnswer function.
 * - EvaluatePlayerAnswerOutput - The return type for the evaluatePlayerAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluatePlayerAnswerInputSchema = z.object({
  playerAnswer: z.string().describe("The player's submitted answer."),
  correctAnswer: z.string().describe('The official correct answer.'),
});
export type EvaluatePlayerAnswerInput = z.infer<typeof EvaluatePlayerAnswerInputSchema>;

const EvaluatePlayerAnswerOutputSchema = z.object({
  isCorrect: z.boolean().describe('Whether the player\u0027s answer is considered correct.'),
  reasoning: z
    .string()
    .describe('A brief explanation for why the answer was judged correct or incorrect.'),
});
export type EvaluatePlayerAnswerOutput = z.infer<typeof EvaluatePlayerAnswerOutputSchema>;

export async function evaluatePlayerAnswer(
  input: EvaluatePlayerAnswerInput
): Promise<EvaluatePlayerAnswerOutput> {
  return evaluatePlayerAnswerFlow(input);
}

const evaluatePlayerAnswerPrompt = ai.definePrompt({
  name: 'evaluatePlayerAnswerPrompt',
  input: {schema: EvaluatePlayerAnswerInputSchema},
  output: {schema: EvaluatePlayerAnswerOutputSchema},
  prompt: `You are a strict but fair judge for a Jeopardy-style game.

Your task is to evaluate a player's answer against the official correct answer. You must consider synonyms, common phrasing variations, and minor spelling differences. If the player's answer is substantially correct, a very close synonym, or contains minor errors that do not change the meaning, mark it as correct. Otherwise, mark it as incorrect.

Provide a brief, concise reasoning for your decision.

Correct Answer: {{{correctAnswer}}}
Player's Answer: {{{playerAnswer}}}`,
});

const evaluatePlayerAnswerFlow = ai.defineFlow(
  {
    name: 'evaluatePlayerAnswerFlow',
    inputSchema: EvaluatePlayerAnswerInputSchema,
    outputSchema: EvaluatePlayerAnswerOutputSchema,
  },
  async input => {
    const {output} = await evaluatePlayerAnswerPrompt(input);
    return output!;
  }
);
