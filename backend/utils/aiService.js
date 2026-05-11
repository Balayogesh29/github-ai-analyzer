const { GoogleGenerativeAI } = require("@google/generative-ai");

/**
 * Service to handle secure and stable Gemini AI interactions.
 * Uses gemini-1.5-flash-latest to avoid crashing the backend.
 */

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates AI analysis for a repository.
 */
async function getAIAnalysis(repoMetadata, languages, readme, fileStructure) {
    const prompt = `You are a SIMPLE and RELIABLE AI repository reviewer.
Provide a lightweight review of this project.

Project Name: ${repoMetadata.full_name}
Description: ${repoMetadata.description || "No description"}
Languages: ${JSON.stringify(languages)}
README Snippet: ${readme ? readme.substring(0, 1500) : "No README available"}
File Structure Summary:
${fileStructure.slice(0, 20).join("\n")}

Respond with ONLY a JSON object containing:
{
  "summary": "Short project summary (max 2 sentences)",
  "strengths": ["list of 2-3 strengths"],
  "improvements": ["list of 2-3 improvements"],
  "codeQuality": "Assumed quality based on structure (one word)"
}
`;

    try {
        console.log(`[AI Service] Generating content with gemini-2.5-flash...`);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
                maxOutputTokens: 8000, // Token limitation requirement
                temperature: 0.7,
                responseMimeType: "application/json",
            },
        });

        const text = result.response.text();
        console.log(`[AI Service] Success generating content. Raw output:`, text);

        let cleanedText = text.trim();
        if (cleanedText.startsWith("```json")) {
            cleanedText = cleanedText.substring(7);
        }
        if (cleanedText.endsWith("```")) {
            cleanedText = cleanedText.substring(0, cleanedText.length - 3);
        }

        return JSON.parse(cleanedText);

    } catch (error) {
        // Log the error internally without exposing stack or API keys
        console.error(`[AI Service] Gemini Generation Error: ${error.message || "Unknown error occurred"}`);
        // Simply throw the error to gracefully fall back in server.js rather than crashing
        throw new Error("AI analysis failed.");
    }
}

module.exports = { getAIAnalysis };
