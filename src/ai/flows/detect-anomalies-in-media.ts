'use server';
/**
 * @fileOverview Detects anomalies such as fire, smoke, or panic in uploaded media.
 *
 * - detectAnomaliesInMedia - A function that handles the anomaly detection process.
 * - DetectAnomaliesInMediaInput - The input type for the detectAnomaliesInMedia function.
 * - DetectAnomaliesInMediaOutput - The return type for the detectAnomaliesInMedia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAnomaliesInMediaInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A media file (image or video) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectAnomaliesInMediaInput = z.infer<typeof DetectAnomaliesInMediaInputSchema>;

const DetectAnomaliesInMediaOutputSchema = z.object({
  anomalies: z
    .array(z.string())
    .describe('A list of anomalies detected in the media, such as fire, smoke, or panic.'),
  summary: z.string().describe('A summary of the detected anomalies.'),
});
export type DetectAnomaliesInMediaOutput = z.infer<typeof DetectAnomaliesInMediaOutputSchema>;

export async function detectAnomaliesInMedia(
  input: DetectAnomaliesInMediaInput
): Promise<DetectAnomaliesInMediaOutput> {
  return detectAnomaliesInMediaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectAnomaliesInMediaPrompt',
  input: {schema: DetectAnomaliesInMediaInputSchema},
  output: {schema: DetectAnomaliesInMediaOutputSchema},
  prompt: `You are an expert in analyzing media for anomalies.

You will analyze the provided media and identify any anomalies present, such as fire, smoke, or panic.

Media: {{media url=mediaDataUri}}

List all detected anomalies and provide a brief summary.

Anomalies:`,
});

const detectAnomaliesInMediaFlow = ai.defineFlow(
  {
    name: 'detectAnomaliesInMediaFlow',
    inputSchema: DetectAnomaliesInMediaInputSchema,
    outputSchema: DetectAnomaliesInMediaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
