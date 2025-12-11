import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-journal-entry-sentiment.ts';
import '@/ai/flows/suggest-improvements-from-sentiment.ts';