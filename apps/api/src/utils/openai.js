import OpenAI from "openai";

let openaiInstance = null;

export function getOpenAI() {
	if (!process.env.OPENAI_API_KEY) {
		throw new Error("OPENAI_API_KEY is not set in environment variables");
	}

	if (!openaiInstance) {
		openaiInstance = new OpenAI({
			apiKey: process.env.OPENAI_API_KEY,
			baseURL: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1"
		});
	}

	return openaiInstance;
}

// For backward compatibility
export const openai = new Proxy({}, {
	get(target, prop) {
		return getOpenAI()[prop];
	},
});

