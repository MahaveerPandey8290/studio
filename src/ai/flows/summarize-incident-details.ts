// Summarize the details of an incident for quick understanding.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeIncidentDetailsInputSchema = z.object({
  incidentDescription: z.string().describe('The description of the incident.'),
  incidentType: z.string().describe('The type of the incident.'),
  location: z.string().describe('The location of the incident.'),
  mediaUrl: z.string().optional().describe('URL of the media associated with the incident.'),
});

export type SummarizeIncidentDetailsInput = z.infer<
  typeof SummarizeIncidentDetailsInputSchema
>;

const SummarizeIncidentDetailsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the incident details.'),
});

export type SummarizeIncidentDetailsOutput = z.infer<
  typeof SummarizeIncidentDetailsOutputSchema
>;

export async function summarizeIncidentDetails(
  input: SummarizeIncidentDetailsInput
): Promise<SummarizeIncidentDetailsOutput> {
  return summarizeIncidentDetailsFlow(input);
}

const summarizeIncidentDetailsPrompt = ai.definePrompt({
  name: 'summarizeIncidentDetailsPrompt',
  input: {schema: SummarizeIncidentDetailsInputSchema},
  output: {schema: SummarizeIncidentDetailsOutputSchema},
  prompt: `Summarize the following incident details for an admin to quickly understand the situation:\n\nIncident Type: {{{incidentType}}}\nDescription: {{{incidentDescription}}}\nLocation: {{{location}}}\n{{#if mediaUrl}}Media URL: {{{mediaUrl}}}{{/if}}\n\nSummary:`,
});

const summarizeIncidentDetailsFlow = ai.defineFlow(
  {
    name: 'summarizeIncidentDetailsFlow',
    inputSchema: SummarizeIncidentDetailsInputSchema,
    outputSchema: SummarizeIncidentDetailsOutputSchema,
  },
  async input => {
    const {output} = await summarizeIncidentDetailsPrompt(input);
    return output!;
  }
);
