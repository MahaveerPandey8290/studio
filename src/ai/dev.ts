

import { config } from 'dotenv';
config();

import '@/ai/flows/classify-incident-type.ts';
import '@/ai/flows/detect-anomalies-in-media.ts';
import '@/ai/flows/summarize-incident-details.ts';
import '@/ai/flows/find-person.ts';
import '@/ai/flows/chatbot.ts';
