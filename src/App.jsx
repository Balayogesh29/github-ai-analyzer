import { useState } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import Dashboard from './components/Dashboard';

function App() {
  const [analyzedUrl, setAnalyzedUrl] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (url) => {
    setAnalyzedUrl(url);
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ repoUrl: url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze repository');
      }

      setAnalysisResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 2rem', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', marginTop: analyzedUrl ? '0' : '8vh', transition: 'margin 0.5s ease' }}>
        <SearchBox onAnalyze={handleAnalyze} isLoading={isLoading} />

        {error && (
          <div style={{ background: 'var(--danger)', color: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {analysisResult && <Dashboard repoUrl={analyzedUrl} result={analysisResult} />}
      </main>

      <footer style={{
        marginTop: '4rem',
        padding: '2rem 0',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        borderTop: '1px solid var(--border-color)',
        fontSize: '0.875rem'
      }}>
        <p>© 2026 GitHub AI Analyzer. Powered by advanced AI models.</p>
      </footer>
    </div>
  );
}

export default App;
