import { GoogleGenAI } from "@google/genai";
import { AnalysisResult } from "../types";

export const analyzeRepository = async (repoUrl: string): Promise<AnalysisResult> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key is missing. Please set the API_KEY environment variable.");
    }

    const ai = new GoogleGenAI({ apiKey });

    // We use the googleSearch tool to allow Gemini to find actual info about the repo 
    // We CANNOT use responseMimeType: "application/json" with googleSearch tool, 
    // so we must request JSON in the prompt text and parse it manually.
    const prompt = `
      You are an expert Senior Software Engineer and Code Mentor participating in the 'GitGrade Hackathon'.
      
      Your task is to analyze the following GitHub repository URL: ${repoUrl}
      
      Use the Google Search tool to find information about this repository. Look for:
      1. What does the project do? (README content)
      2. What languages and technologies are used?
      3. Is there documentation?
      4. Are there tests?
      5. How is the project structured?
      
      Based on your findings (or estimation if deep code access is restricted), generate a 'Repository Mirror' report.
      
      Evaluate it on:
      - Code quality & readability
      - Project structure & organization
      - Documentation & clarity
      - Test coverage & maintainability
      - Real-world relevance & usefulness
      
      Be honest, constructive, and encouraging. If the repository seems empty or invalid, reflect that in a low score and advice to add content.
      
      RETURN YOUR RESPONSE AS A PURE VALID JSON OBJECT. Do not use markdown code blocks. The JSON must match this structure exactly:
      {
        "repoName": "string",
        "overallScore": number (0-100),
        "level": "Beginner" | "Intermediate" | "Advanced",
        "summary": "string",
        "roadmap": ["string", "string", ...],
        "dimensions": {
          "codeQuality": number (0-10),
          "structure": number (0-10),
          "documentation": number (0-10),
          "testing": number (0-10),
          "relevance": number (0-10)
        },
        "keyStrengths": ["string", ...],
        "keyWeaknesses": ["string", ...]
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType and responseSchema removed to allow tool use
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    // Clean markdown formatting if present (e.g. ```json ... ```)
    const jsonString = text.replace(/```json\n?|```/g, '').trim();
    
    let result: AnalysisResult;
    try {
      result = JSON.parse(jsonString) as AnalysisResult;
    } catch (e) {
      console.error("Failed to parse JSON response", jsonString);
      throw new Error("Failed to generate a valid analysis. Please try again.");
    }

    // Extract Grounding Metadata (Sources)
    // The SDK structure typically places this in candidates[0].groundingMetadata
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web)
      .map((web: any) => ({
        title: web.title || "Source",
        uri: web.uri
      }));

    if (sources.length > 0) {
      result.sources = sources;
    }

    return result;

  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};