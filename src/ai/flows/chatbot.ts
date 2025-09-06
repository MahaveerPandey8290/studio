
'use server';
/**
 * @fileOverview A chatbot AI agent to answer user questions.
 *
 * - askChatbot - A function that handles chatbot queries.
 * - ChatbotInput - The input type for the askChatbot function.
 * - ChatbotOutput - The return type for the askChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

const ChatbotInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  question: z.string().describe('The user\'s latest question.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.object({
  answer: z.string().describe('The chatbot\'s answer.'),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function askChatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: {schema: ChatbotInputSchema},
  output: {schema: ChatbotOutputSchema},
  prompt: `You are a helpful AI assistant for the Drishti Command application.

Your role is to answer user questions about the event, the application's features, and how to get help. You can also assist with reporting issues.

You should be friendly, concise, and helpful.

Here are some facts about the application you should know:
- Drishti Command is an AI-powered platform for managing safety and incidents at large events.
- Users can report incidents (like medical emergencies, fires, or security issues) through the dashboard.
- Users can use the "Lost & Found" feature to find missing people using a photo.
- Admins use a command center to monitor all incidents, view a live map, and dispatch emergency services.
- The app uses Gemini AI for features like incident classification and face matching.

Here is the conversation history:
{{#each history}}
{{role}}: {{{content}}}
{{/each}}

User's new question:
{{{question}}}

Provide a helpful answer.`,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
