'use server';

/**
 * @fileOverview An incident type classification AI agent.
 *
 * - classifyIncidentType - A function that classifies the incident type based on the user's report.
 * - ClassifyIncidentTypeInput - The input type for the classifyIncidentType function.
 * - ClassifyIncidentTypeOutput - The return type for the classifyIncidentType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyIncidentTypeInputSchema = z.object({
  textReport: z.string().describe('The text report of the incident.'),
  imageUrl: z.string().optional().describe(
    'The URL of the image associated with the incident, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep this description consistent with guidance
  ),
  videoUrl: z.string().optional().describe(
    'The URL of the video associated with the incident, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // keep this description consistent with guidance
  ),
});

export type ClassifyIncidentTypeInput = z.infer<
  typeof ClassifyIncidentTypeInputSchema
>;

const ClassifyIncidentTypeOutputSchema = z.object({
  incidentType: z
    .enum(['medical', 'police', 'fire', 'other'])
    .describe('The classified incident type.'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('Confidence score of the classification (0 to 1).'),
});

export type ClassifyIncidentTypeOutput = z.infer<
  typeof ClassifyIncidentTypeOutputSchema
>;

export async function classifyIncidentType(
  input: ClassifyIncidentTypeInput
): Promise<ClassifyIncidentTypeOutput> {
  return classifyIncidentTypeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyIncidentTypePrompt',
  input: {schema: ClassifyIncidentTypeInputSchema},
  output: {schema: ClassifyIncidentTypeOutputSchema},
  prompt: `You are an AI agent specializing in classifying incident types based on user reports.

  Analyze the provided information and classify the incident into one of the following categories: medical, police, fire, or other.

  Consider the text report, image, and video (if available) to make the classification.

  If an image or video is present, prioritize visual information for classification.  If no image or video is provided classify the incident based on the text report.

  Return the incident type and a confidence score (0 to 1) indicating the certainty of the classification.

  Text Report: {{{textReport}}}
  {{#if imageUrl}}Image: {{media url=imageUrl}}{{/if}}
  {{#if videoUrl}}Video: {{media url=videoUrl}}{{/if}}`,
});

const classifyIncidentTypeFlow = ai.defineFlow(
  {
    name: 'classifyIncidentTypeFlow',
    inputSchema: ClassifyIncidentTypeInputSchema,
    outputSchema: ClassifyIncidentTypeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
