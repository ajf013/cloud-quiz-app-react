import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('Error: GEMINI_API_KEY is missing in .env file.');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        console.log('Fetching available models...');
        // For older SDK versions, usage might differ, but in 0.21.0+ this is not directly exposed 
        // on the main class in the same way for listing.
        // However, the standard error message suggests calling ListModels. 
        // We can try to make a raw request or use the verify method.

        // Actually, checking the docs/source for @google/generative-ai, there isn't a top-level listModels helper 
        // exposed easily in the main quickstart path, but we can try a simple generation on a "known good" model name 
        // or just try to debug the key validity.

        // Let's try to infer if the key is valid by just instantiating and trying a very basic model "gemini-pro" again,
        // but honestly the previous error was definitive (404).

        // Let's try to query the ID directly if possible via REST to see *exactly* what's going on, 
        // bypassing the SDK for a moment to see if it's an SDK version issue.

        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            console.error('API Error:', data.error);
        } else if (data.models) {
            console.log('Successfully connected! Available models:');
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${m.name}`);
                }
            });
        } else {
            console.log('Unexpected response:', data);
        }

    } catch (error) {
        console.error('Script Error:', error);
    }
}

listModels();
