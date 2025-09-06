
'use server';
/**
 * @fileOverview A face-matching AI agent to find lost individuals.
 *
 * - findPerson - A function that handles the person finding process.
 * - FindPersonInput - The input type for the findPerson function.
 * - FindPersonOutput - The return type for the findPerson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindPersonInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a person to search for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().optional().describe('An optional description of the person.'),
});
export type FindPersonInput = z.infer<typeof FindPersonInputSchema>;

const FindPersonOutputSchema = z.object({
  found: z.boolean().describe('Whether or not the person was found.'),
  lastSeenLocation: z.string().optional().describe('The last known location of the person if found.'),
  timestamp: z.string().optional().describe('The timestamp of the last sighting.'),
  matchConfidence: z.number().optional().min(0).max(1).describe('Confidence score of the match (0 to 1).'),
  message: z.string().describe('A message to the user about the result.'),
});
export type FindPersonOutput = z.infer<typeof FindPersonOutputSchema>;

export async function findPerson(input: FindPersonInput): Promise<FindPersonOutput> {
  return findPersonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findPersonPrompt',
  input: {schema: FindPersonInputSchema},
  output: {schema: FindPersonOutputSchema},
  prompt: `You are a security AI specializing in finding lost people in a large venue using a network of cameras.

Analyze the provided photo and description to find a match in the live camera feeds.

Photo to match: {{media url=photoDataUri}}
{{#if description}}Description: {{{description}}}{{/if}}

If a match is found, provide the last seen location, timestamp, and a confidence score. If no match is found, inform the user and suggest next steps. For this prototype, you can simulate the results. If you find a match, create a plausible but fake location and timestamp.

Example successful response:
{
  "found": true,
  "lastSeenLocation": "Near the north entrance, heading towards the main stage.",
  "timestamp": "2024-08-15T14:35:10Z",
  "matchConfidence": 0.88,
  "message": "We've found a potential match. Security has been notified and is proceeding to the location."
}

Example unsuccessful response:
{
  "found": false,
  "message": "We could not find a match in the live camera feeds. Please check with the nearest information booth and provide a detailed description."
}
`,
});

const findPersonFlow = ai.defineFlow(
  {
    name: 'findPersonFlow',
    inputSchema: FindPersonInputSchema,
    outputSchema: FindPersonOutputSchema,
  },
  async input => {
    // In a real application, you would have a tool here to search a vector database
    // of faces from camera feeds. For this prototype, we'll let the LLM simulate the result.
    const {output} = await prompt(input);
    return output!;
  }
);
