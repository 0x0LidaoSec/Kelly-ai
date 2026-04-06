import { GoogleGenerativeAI } from "@google/generative-ai";

let geminiInstance = null;

export function getGemini() {
	if (!process.env.GOOGLE_GEMINI_API_KEY) {
		throw new Error("GOOGLE_GEMINI_API_KEY is not set in environment variables");
	}

	if (!geminiInstance) {
		geminiInstance = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
	}

	return geminiInstance;
}

export const gemini = new Proxy({}, {
	get(target, prop) {
		return getGemini()[prop];
	},
});
