/**
 * Service to handle GitHub API interactions and URL parsing.
 */

/**
 * Parses a GitHub URL or owner/repo string.
 * @param {string} url 
 * @returns {{ owner: string, repo: string } | null}
 */
function parseGitHubUrl(url) {
    try {
        let cleanUrl = url.trim().replace(/\/$/, "").replace(/\.git$/, "");

        // Handle owner/repo format
        if (!cleanUrl.startsWith("http") && cleanUrl.includes("/")) {
            const parts = cleanUrl.split("/");
            if (parts.length === 2) return { owner: parts[0], repo: parts[1] };
        }

        const urlObj = new URL(cleanUrl);
        if (urlObj.hostname !== "github.com") return null;

        const parts = urlObj.pathname.split("/").filter(Boolean);
        if (parts.length >= 2) {
            return { owner: parts[0], repo: parts[1] };
        }
        return null;
    } catch (error) {
        return null;
    }
}

/**
 * Fetches repository metadata from GitHub API.
 */
async function fetchRepoData(owner, repo) {
    const url = `https://api.github.com/repos/${owner}/${repo}`;
    const response = await fetch(url, {
        headers: { "User-Agent": "GitHub-AI-Analyzer", "Accept": "application/vnd.github+json" },
        signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) {
        throw new Error(`GitHub Meta Fetch Failed: ${response.statusText}`);
    }
    return response.json();
}

/**
 * Fetches repository README (best-effort).
 */
async function fetchReadme(owner, repo) {
    try {
        const url = `https://api.github.com/repos/${owner}/${repo}/readme`;
        const response = await fetch(url, {
            headers: { "User-Agent": "GitHub-AI-Analyzer", "Accept": "application/vnd.github.raw+json" },
            signal: AbortSignal.timeout(15000)
        });

        if (response.ok) {
            const text = await response.text();
            return text.slice(0, 2000); // Trim to requested length
        }
    } catch (e) {
        console.error("README Fetch Error (Ignoring):", e.message);
    }
    return null;
}

/**
 * Fetches repository languages.
 */
async function fetchLanguages(owner, repo) {
    try {
        const url = `https://api.github.com/repos/${owner}/${repo}/languages`;
        const response = await fetch(url, {
            headers: { "User-Agent": "GitHub-AI-Analyzer", "Accept": "application/vnd.github+json" },
            signal: AbortSignal.timeout(15000)
        });
        if (response.ok) return await response.json();
    } catch (e) {
        console.error("Languages Fetch Error (Ignoring):", e.message);
    }
    return {};
}

/**
 * Fetches file tree (limited depth/count).
 */
async function fetchFileTree(owner, repo, branch = "main") {
    try {
        const url = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;
        const response = await fetch(url, {
            headers: { "User-Agent": "GitHub-AI-Analyzer", "Accept": "application/vnd.github+json" },
            signal: AbortSignal.timeout(15000)
        });

        if (response.ok) {
            const data = await response.json();
            return data.tree
                .filter(item => item.type === "blob")
                .map(item => item.path)
                .slice(0, 20); // Limit to 20 files for token optimization
        }
    } catch (e) {
        console.error("File Tree Fetch Error (Ignoring):", e.message);
    }
    return [];
}

module.exports = {
    parseGitHubUrl,
    fetchRepoData,
    fetchReadme,
    fetchLanguages,
    fetchFileTree
};
