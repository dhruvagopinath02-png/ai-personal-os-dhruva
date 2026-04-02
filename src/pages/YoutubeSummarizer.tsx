import { useState } from 'react';
import { Youtube, Search, Loader2, AlertCircle, FileText } from 'lucide-react';

export default function YoutubeSummarizer() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    title: string;
    videoId: string;
    notes: string;
    isFallback?: boolean;
  } | null>(null);

  const handleSummarize = async () => {
    if (!url) return;
    setLoading(true);
    setResult(null);
    setError('');

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to summarize video');
      }

      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(`Error summarizing video. ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const renderNotes = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      // Headers
      if (line.startsWith('## ')) {
        return <h3 key={i} style={{ color: 'white', marginTop: '1.5rem', marginBottom: '1rem', fontSize: '1.4rem' }}>{line.replace('## ', '')}</h3>;
      }
      if (line.startsWith('### ')) {
        return <h4 key={i} style={{ color: 'var(--primary)', marginTop: '1.2rem', marginBottom: '0.75rem', fontSize: '1.1rem' }}>{line.replace('### ', '')}</h4>;
      }
      // Bold text in bullets
      if (line.startsWith('- **')) {
        const match = line.match(/^- \*\*(.+?)\*\*:?\s*(.*)/);
        if (match) {
          return (
            <li key={i} style={{ marginLeft: '1.2rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>
              <strong style={{ color: 'white' }}>{match[1]}</strong>{match[2] ? `: ${match[2]}` : ''}
            </li>
          );
        }
      }
      // Regular bullets
      if (line.startsWith('- ')) {
        return <li key={i} style={{ marginLeft: '1.2rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>{line.replace('- ', '')}</li>;
      }
      // Empty lines
      if (line.trim() === '') {
        return <div key={i} style={{ height: '0.8rem' }} />;
      }
      // Regular text
      return <p key={i} style={{ color: 'var(--muted)', lineHeight: '1.8', margin: '0 0 0.5rem 0' }}>{line}</p>;
    });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px' }}>
          <Youtube size={32} color="#ef4444" />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem' }}>YouTube Summarizer</h1>
          <p style={{ color: 'var(--muted)', margin: '0.25rem 0 0 0' }}>Paste a YouTube URL below to instantly generate structured AI study notes.</p>
        </div>
      </div>

      {/* Input Form */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSummarize()}
          placeholder="https://www.youtube.com/watch?v=..."
          style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(24, 24, 27, 0.8)', color: 'white', outline: 'none', fontSize: '1rem' }}
          disabled={loading}
        />
        <button 
          onClick={handleSummarize}
          disabled={loading || !url}
          style={{ background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '12px', padding: '0 2rem', height: '54px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.2s', opacity: loading || !url ? 0.7 : 1, minWidth: '160px', justifyContent: 'center' }}
        >
          {loading ? <Loader2 className="spinner" size={20} /> : <Search size={20} />}
          {loading ? 'Analyzing...' : 'Summarize'}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '12px', color: '#fca5a5', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="glass-panel animate-pulse" style={{ padding: '2rem', flex: 1 }}>
          <div style={{ height: '24px', width: '30%', background: 'var(--border)', borderRadius: '4px', marginBottom: '2rem' }}></div>
          <div style={{ height: '16px', width: '100%', background: 'var(--border)', borderRadius: '4px', marginBottom: '1rem' }}></div>
          <div style={{ height: '16px', width: '90%', background: 'var(--border)', borderRadius: '4px', marginBottom: '1rem' }}></div>
          <div style={{ height: '16px', width: '95%', background: 'var(--border)', borderRadius: '4px', marginBottom: '2rem' }}></div>
          <div style={{ textAlign: 'center', color: 'var(--muted)', marginTop: '3rem' }}>
            <Loader2 className="spinner" size={32} style={{ margin: '0 auto 1rem auto', color: 'var(--primary)' }} />
            <p>Bypassing standard capabilities and extracting raw video transcript...</p>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="animate-fade-up" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <img 
              src={`https://img.youtube.com/vi/${result.videoId}/mqdefault.jpg`} 
              alt={result.title}
              style={{ width: '200px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
            />
            <div>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{result.title}</h2>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 600 }}>
                <FileText size={14} /> Notes Generated Successfully
              </span>
              {result.isFallback && (
                <p style={{ color: '#fbbf24', fontSize: '0.85rem', marginTop: '0.5rem', margin: '0.5rem 0 0 0' }}>
                  Note: Official transcript unavailable. Created estimated summary using web context.
                </p>
              )}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
            {renderNotes(result.notes)}
          </div>
        </div>
      )}

    </div>
  );
}
