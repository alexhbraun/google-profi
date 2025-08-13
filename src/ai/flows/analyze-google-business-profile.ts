// src/ai/flows/analyze-google-business-profile.ts
'use server';
/**
 * @fileOverview Analyzes a Google Business Profile and provides actionable recommendations.
 *
 * - analyzeProfile - A function that handles the analysis of a Google Business Profile.
 * - AnalyzeProfileInput - The input type for the analyzeProfile function.
 * - AnalyzeProfileOutput - The return type for the analyzeProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeProfileInputSchema = z.object({
  profileDescription: z
    .string()
    .describe('A detailed description of the Google Business Profile, including current content, statistics, and customer reviews.'),
});
export type AnalyzeProfileInput = z.infer<typeof AnalyzeProfileInputSchema>;

const AnalyzeProfileOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the Google Business Profile analysis.'),
  recommendations: z.string().describe('Actionable recommendations for improving the Google Business Profile to boost local search rankings.'),
});
export type AnalyzeProfileOutput = z.infer<typeof AnalyzeProfileOutputSchema>;

export async function analyzeProfile(input: AnalyzeProfileInput): Promise<AnalyzeProfileOutput> {
  return analyzeProfileFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeProfilePrompt',
  input: {schema: AnalyzeProfileInputSchema},
  output: {schema: AnalyzeProfileOutputSchema},
  prompt: `You are an AI expert in Google Business Profile optimization. Analyze the following Google Business Profile description and provide actionable recommendations to improve its local search rankings.

Profile Description: {{{profileDescription}}}

Summary:
Recommendations:`, // Provide a summary and actionable recommendations.
});

const analyzeProfileFlow = ai.defineFlow(
  {
    name: 'analyzeProfileFlow',
    inputSchema: AnalyzeProfileInputSchema,
    outputSchema: AnalyzeProfileOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
