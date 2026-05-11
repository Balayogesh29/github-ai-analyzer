import { Github, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="glass-panel animate-fade-in" style={{ padding: '1.5rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-tertiary))',
          padding: '10px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Github size={24} color="white" />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }} className="gradient-text">
            GitHub AI Analyzer
          </h1>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Deep repository insights powered by AI
          </p>
        </div>
      </div>


    </header>
  );
}
