function parseGitHubUrl(url) {
    try {
        // Clean the URL: remove .git, trailing slash, and leading/trailing whitespace
        let cleanUrl = url.trim().replace(/\/$/, "").replace(/\.git$/, "");

        // If it's just owner/repo format
        if (!cleanUrl.startsWith("http")) {
            const parts = cleanUrl.split("/");
            if (parts.length === 2) {
                return { owner: parts[0], repo: parts[1] };
            }
            return null;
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

const testUrls = [
    "https://github.com/Balayogesh29/cryotocash-dashboard.git",
    "https://github.com/Balayogesh29/cryotocash-dashboard",
    "https://github.com/Balayogesh29/cryotocash-dashboard/",
    "https://github.com/Balayogesh29/cryotocash-dashboard.git/",
    "Balayogesh29/cryotocash-dashboard",
    "invalid-url",
    " https://github.com/owner/repo.git ",
    "https://other.com/owner/repo"
];

console.log("Starting GitHub URL parsing tests...\n");

testUrls.forEach(url => {
    const result = parseGitHubUrl(url);
    console.log(`Input: "${url}"`);
    console.log(`Result: ${result ? JSON.stringify(result) : "NULL"}`);
    console.log("-".repeat(30));
});
