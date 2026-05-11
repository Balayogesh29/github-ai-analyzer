import { useState } from 'react';
import { Search, ArrowRight, Loader } from 'lucide-react';

export default function SearchBox({ onAnalyze, isLoading }) {
    const [url, setUrl] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (url && !isLoading) {
            onAnalyze(url);
        }
    };

    return (
        <div className="animate-fade-in delay-100" style={{
            maxWidth: '800px',
            margin: '0 auto 3rem auto',
            textAlign: 'center'
        }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Analyze any GitHub Repository
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '2rem' }}>
                Paste a URL below to get an instant AI-powered code review, architecture analysis, and security scan.
            </p>

            <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
                <div style={{
                    position: 'absolute',
                    inset: '-2px',
                    background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-tertiary), var(--accent-secondary))',
                    borderRadius: '18px',
                    opacity: isFocused || isHovered ? 1 : 0.5,
                    filter: isFocused ? 'blur(12px)' : 'blur(8px)',
                    transition: 'all 0.4s ease',
                    zIndex: -1
                }} />

                <div className="glass-panel"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0.5rem',
                        borderRadius: '16px',
                        background: isFocused ? 'var(--bg-secondary)' : 'var(--glass-bg)',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div style={{ padding: '0 1rem', display: 'flex', alignItems: 'center' }}>
                        <Search size={24} color={isFocused ? "var(--accent-tertiary)" : "var(--text-secondary)"}
                            style={{ transition: 'color 0.3s ease' }} />
                    </div>

                    <input
                        type="text"
                        placeholder="https://github.com/username/repository"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-primary)',
                            fontSize: '1.125rem',
                            padding: '1rem 0',
                            outline: 'none',
                            width: '100%'
                        }}
                    />

                    <button
                        type="submit"
                        disabled={!url || isLoading}
                        style={{
                            background: url ? 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))' : 'rgba(255,255,255,0.1)',
                            border: 'none',
                            padding: '1rem 2rem',
                            borderRadius: '12px',
                            color: 'white',
                            fontWeight: 600,
                            fontSize: '1rem',
                            cursor: url && !isLoading ? 'pointer' : 'not-allowed',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            transition: 'all 0.3s ease',
                            opacity: url ? 1 : 0.5
                        }}
                    >
                        {isLoading ? (
                            <>
                                <Loader size={20} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                                Analyzing
                                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                            </>
                        ) : (
                            <>
                                Analyze
                                <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </div>
            </form>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem',
                marginTop: '1.5rem',
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
            }}>
                <span>Try playing with:</span>
                <button style={{ background: 'none', border: 'none', color: 'var(--accent-tertiary)', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setUrl('https://github.com/facebook/react')}>facebook/react</button>
                <button style={{ background: 'none', border: 'none', color: 'var(--accent-tertiary)', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setUrl('https://github.com/vuejs/core')}>vuejs/core</button>
            </div>
        </div>
    );
}
