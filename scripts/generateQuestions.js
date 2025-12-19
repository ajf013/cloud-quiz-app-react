import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import { quizData as currentData } from '../src/data/quizData.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error('Error: GEMINI_API_KEY is missing in .env file.');
    console.error('Please get a free key from https://aistudio.google.com/app/apikey');
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

// Helper to get a working model
const getWorkingModel = async () => {
    // List of models to try, prioritized by availability and speed
    // Based on available models: gemini-2.5-flash, gemini-2.0-flash, gemini-2.0-flash-lite, etc.
    const modelsToTry = [
        "gemini-2.5-flash",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite-preview-02-05", // Try lite version
        "gemini-2.5-flash-lite",
        "gemini-2.0-flash-exp"
    ];

    for (const modelName of modelsToTry) {
        try {
            console.log(`Testing model: ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            // Simple test generation
            await model.generateContent("Hello");
            console.log(`Successfully connected to ${modelName}`);
            return model;
        } catch (error) {
            console.warn(`Failed to connect to ${modelName}: ${error.message}`);
            // If quota exceeded, we might want to wait? But simpler to just try next model.
        }
    }
    throw new Error("Could not connect to any Gemini models. Check your API key and permissions.");
};

// Initialize model lazily
let model;

const generateQuestionsForCategory = async (categoryName, categoryId) => {
    if (!model) {
        try {
            model = await getWorkingModel();
        } catch (e) {
            console.error(e.message);
            process.exit(1);
        }
    }

    console.log(`Generating questions for: ${categoryName} (${categoryId})...`);

    // We request 25 questions to ensure we have a good set.
    const prompt = `
    Generate 25 multiple-choice questions for the certification exam: "${categoryName}" (ID: ${categoryId}).
    
    Requirements:
    1. Output MUST be a valid JSON array of objects.
    2. Each object must follow this structure:
       {
         "id": <number>,
         "category": "${categoryId}",
         "difficulty": "<Easy|Medium|Hard>",
         "question": "<question text>",
         "options": ["<option1>", "<option2>", "<option3>", "<option4>"],
         "correctAnswer": "<correct option text>"
       }
    3. Ensure a mix of difficulties: ~8 Easy, ~9 Medium, ~8 Hard.
    4. "correctAnswer" MUST be exactly one of the strings in "options".
    5. Do not include any markdown formatting (like \`\`\`json), just the raw JSON array.
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // Clean up markdown code blocks if present (Gemini sometimes adds them)
        text = text.replace(/^```json/i, '').replace(/```$/, '').trim();

        const questions = JSON.parse(text);
        return questions;

    } catch (error) {
        console.error(`Failed to generate questions for ${categoryName}:`, error.message);
        return [];
    }
};

const main = async () => {
    console.log('Starting question generation with Google Gemini...');

    // 1. Load existing questions into a map for easy lookup
    // Key: category_id, Value: Array of questions
    const existingQuestionsMap = {};
    if (currentData.questions && Array.isArray(currentData.questions)) {
        currentData.questions.forEach(q => {
            if (!existingQuestionsMap[q.category]) {
                existingQuestionsMap[q.category] = [];
            }
            // Sanitize existing questions to ensure they have required fields
            if (q.question && q.options && q.correctAnswer) {
                existingQuestionsMap[q.category].push(q);
            }
        });
    }

    let allQuestions = [];

    // 2. Iterate through categories
    for (const category of currentData.categories) {
        const existingForCategory = existingQuestionsMap[category.id] || [];

        // If we already have enough questions (e.g., >= 20), skip generation
        if (existingForCategory.length >= 20) {
            console.log(`Category ${category.name} (${category.id}) already has ${existingForCategory.length} questions. Skipping generation.`);
            allQuestions = [...allQuestions, ...existingForCategory];
            continue;
        }

        console.log(`Generating questions for ${category.name}...`);

        let newQuestions = [];
        let attempts = 0;
        const maxAttempts = 3;

        while (attempts < maxAttempts) {
            newQuestions = await generateQuestionsForCategory(category.name, category.id);

            if (newQuestions.length > 0) {
                break; // Success
            }

            attempts++;
            if (attempts < maxAttempts) {
                console.log(`Generation failed for ${category.name}. Retrying in 10s (Attempt ${attempts + 1}/${maxAttempts})...`);
                await new Promise(resolve => setTimeout(resolve, 10000));
            }
        }

        if (newQuestions.length === 0) {
            console.warn(`Failed to generate questions for ${category.name} after ${maxAttempts} attempts.`);
            // Keep existing ones if any
            if (existingForCategory.length > 0) {
                console.log(`Retaining ${existingForCategory.length} existing questions for ${category.name}.`);
                allQuestions = [...allQuestions, ...existingForCategory];
            }
            continue;
        }

        // Add new questions
        allQuestions = [...allQuestions, ...newQuestions];

        // Delay to respect rate limits (increased to 10s to be safe)
        console.log("Waiting 10 seconds to respect API rate limits...");
        await new Promise(resolve => setTimeout(resolve, 10000));
    }

    if (allQuestions.length === 0) {
        console.error("No questions were generated or preserved. Aborting file update.");
        return;
    }

    // 3. Final ID re-assignment to ensure uniqueness and sequence
    const finalQuestions = allQuestions.map((q, index) => ({
        ...q,
        id: index + 1
    }));

    const newQuizData = {
        categories: currentData.categories,
        difficulties: currentData.difficulties,
        questions: finalQuestions
    };

    const outputPath = path.resolve(__dirname, '../src/data/quizData.js');
    const fileContent = `export const quizData = ${JSON.stringify(newQuizData, null, 2)};\n`;

    fs.writeFileSync(outputPath, fileContent, 'utf-8');
    console.log(`Successfully updated ${outputPath} with ${finalQuestions.length} questions.`);
};

main();
