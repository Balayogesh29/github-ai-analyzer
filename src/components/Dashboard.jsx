import { ShieldCheck, Zap, Layers, Activity, Star, CheckCircle, Info, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

export default function Dashboard({ repoUrl, result }) {
    if (!result) return null;

    const { repo, analysis, isFallback } = result;

    if (!analysis) return <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>No analysis available.</div>;

    const qualityColor = analysis.codeQuality?.toLowerCase().includes('high') ? 'var(--success)' :
        analysis.codeQuality?.toLowerCase().includes('basic') ? 'var(--warning)' : 'var(--accent-primary)';

    return (
        <div className="animate-fade-in delay-200" style={{ padding: '0 0 4rem 0' }}>
            {/* Header Section */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '2rem',
                padding: '1.5rem 0',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
                        <a href={repo.url} target="_blank" rel="noopener noreferrer" className="gradient-text" style={{ textDecoration: 'none' }}>
                            {repo.name}
                        </a>
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '0.5rem', maxWidth: '600px' }}>
                        {repo.description || "No repository description provided."}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600 }}>
                        <Star size={16} color="var(--warning)" fill="var(--warning)" /> {repo.stars.toLocaleString()}
                    </div>
                    <div style={{
                        background: isFallback ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        color: isFallback ? 'var(--warning)' : 'var(--success)',
                        padding: '0.5rem 1rem',
                        borderRadius: '12px',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        border: `1px solid ${isFallback ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
                    }}>
                        {isFallback ? <Info size={16} /> : <Sparkles size={16} />}
                        {isFallback ? 'Heuristic Analysis' : 'AI Analysis Ready'}
                    </div>
                </div>
            </div>

            {/* Analysis Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>

                {/* Summary Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-tertiary)' }}>
                        <Activity size={20} /> Project Overview
                    </h4>
                    <p style={{ lineHeight: '1.6', color: 'var(--text-primary)', fontSize: '1.05rem' }}>{analysis.summary}</p>
                    {isFallback && (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '1rem', fontStyle: 'italic' }}>
                            * Falling back to heuristic analysis due to AI quota limits.
                        </p>
                    )}
                </div>

                {/* Quality Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Core Quality</h4>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, color: qualityColor, margin: '0.5rem 0' }}>{analysis.codeQuality}</div>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '0.5rem' }}>
                        {analysis.languages?.slice(0, 3).map(lang => (
                            <span key={lang} style={{ fontSize: '0.75rem', padding: '2px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>{lang}</span>
                        ))}
                    </div>
                </div>

                {/* Strengths Card */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--success)' }}>
                        <ShieldCheck size={20} /> Key Strengths
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {analysis.strengths?.map((s, i) => (
                            <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--text-secondary)' }}>
                                <div style={{ marginTop: '4px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)', flexShrink: 0 }} />
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Improvements Card */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-primary)' }}>
                        <TrendingUp size={20} /> Recommended Improvements
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {analysis.improvements?.map((s, i) => (
                            <li key={i} style={{ marginBottom: '0.8rem', display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--text-secondary)' }}>
                                <AlertCircle size={16} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    );
}

