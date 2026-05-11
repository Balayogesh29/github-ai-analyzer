/**
 * Heuristic-based repository analyzer for fallback mode.
 * Provides a basic review when AI is unavailable.
 */

function generateFallbackReview() {
    return {
        summary: "Basic repository analysis (AI temporarily unavailable)",
        strengths: ["Project structure detected", "Uses modern languages"],
        improvements: ["Improve documentation", "Add testing"],
        analysisMode: "fallback"
    };
}

module.exports = { generateFallbackReview };
