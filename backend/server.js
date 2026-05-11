const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");

// Import Modular Services
const githubService = require("./utils/githubService");
const aiService = require("./utils/aiService");
const fallbackAnalyzer = require("./utils/fallbackAnalyzer");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root Route (Health Check)
app.get("/", (req, res) => {
    res.send("GitHub AI Analyzer Backend is Running 🚀 - Lightweight Version");
});

// JSON Error Handling Middleware
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: "Invalid JSON payload" });
    }
    next();
});

// Main Analysis Route
app.post("/analyze", async (req, res) => {
    const { repoUrl } = req.body;
    console.log(`\n--- [REQUEST] Analyzing: ${repoUrl} ---`);

    try {
        if (!repoUrl) {
            return res.status(400).json({ error: "Repository URL is required." });
        }

        // 1. Parsing
        const repoInfo = githubService.parseGitHubUrl(repoUrl);
        if (!repoInfo) {
            return res.status(400).json({ success: false, error: "Invalid GitHub repository URL" });
        }

        // 2. Fetching Data (Safe with timeouts & error handling)
        console.log(`[GitHub Service] Fetching data for ${repoInfo.owner}/${repoInfo.repo}...`);
        const [repoMetadata, readme, languages, fileTree] = await Promise.all([
            githubService.fetchRepoData(repoInfo.owner, repoInfo.repo),
            githubService.fetchReadme(repoInfo.owner, repoInfo.repo),
            githubService.fetchLanguages(repoInfo.owner, repoInfo.repo),
            githubService.fetchFileTree(repoInfo.owner, repoInfo.repo)
        ]);

        // 3. AI Analysis with Fallback
        let analysis;
        let usedFallback = false;

        try {
            console.log(`[AI Service] Attempting AI analysis...`);
            analysis = await aiService.getAIAnalysis(repoMetadata, languages, readme, fileTree);
        } catch (aiError) {
            console.warn(`[AI Service] AI Failed: ${aiError.message}. Triggering fallback...`);
            usedFallback = true;
            analysis = fallbackAnalyzer.generateFallbackReview();
        }

        // 4. Return Output
        return res.status(200).json({
            repo: {
                name: repoMetadata.full_name,
                description: repoMetadata.description,
                url: repoMetadata.html_url,
                stars: repoMetadata.stargazers_count,
                languages: Object.keys(languages)
            },
            analysis,
            isFallback: usedFallback
        });

    } catch (error) {
        console.error("[Fatal Error]:", error);
        return res.status(error.status || 500).json({
            success: false,
            error: error.message || "An unexpected server error occurred."
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
