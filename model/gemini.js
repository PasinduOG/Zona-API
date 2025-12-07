import {GoogleGenAI} from '@google/genai'
import {configDotenv} from "dotenv";
configDotenv();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export default async function textGenerate(message) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: message,
        });
        return response.text;
    } catch (error) {
        return error.message;
    }
}
