import { GoogleGenAI } from "@google/genai";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const fallback_models = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.6-flash",
  "gemini-3-flash",
  "gemini-2.5-flash-lite",
  "gemini-4-hydrogen",
  "gemini-3.8-flash",
];

async function withTimeout(promise, ms) {
  let timerId;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      const err = new Error(`Timeout after ${ms}ms`);
      err.status = 504;
      reject(err);
    }, ms);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timerId);
  }
}

export default async function generateWithFbAi({
  contents,
  config = {},
  timeout = 15000,
}) {
  let lastError = null;

  for (const model of fallback_models) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({ model, contents, config }),
        timeout,
      );

      if (!response?.text) {
        throw new Error(`Empty response from ${model}`);
      }

      return { text: response.text, modelUsed: model };
    } catch (error) {
      lastError = error;
      const status = error?.status || error?.code;

      console.warn(
        `[Gemini fallback] Model ${model} failed (${status || error.message}). Jumping to next model...`,
      );

      if ([400, 401, 403].includes(status)) {
        throw error;
      }
    }
  }

  const err = new Error(
    `All fallback models failed. Last error: ${lastError?.message || "Unknown error"}`,
  );
  err.status = 503;
  throw err;
}
