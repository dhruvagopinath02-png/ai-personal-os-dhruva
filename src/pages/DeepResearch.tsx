import { useState } from 'react';
import { BookOpen, Send, Loader2 } from 'lucide-react';
import { deepResearch } from '../lib/gemini';

export default function DeepResearch() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{q: string, a: string}[]>([]);

  const handleResearch = async () => {
    if (!query) return;
    
    const currentQuery = query;
    setQuery('');
    setLoading(true);

    try {
      const result = await deepResearch(currentQuery);
      setResults([{q: currentQuery, a: result}, ...results]);
    } catch (err: any) {
      console.error(err);
      setResults([{q: currentQuery, a: `Error conducting research. Please ensure Gemini API Key is configured.\n\nDetails: ${err.message}`}, ...results]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <BookOpen size={32} color="var(--primary)" />
        <h1 style={{ margin: 0 }}>Deep Research</h1>
      </div>
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
        Ask any complex question or topic. The AI will provide comprehensive, well-structured research.
      </p>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '2rem' }}>
        {results.map((item, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ margin: '0 0 1.5rem 0', color: 'var(--primary)', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>Q: {item.q}</h3>
            <div style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--foreground)' }}>
              {item.a}
            </div>
          </div>
        ))}
        {results.length === 0 && !loading && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)' }}>
            Start your research by typing a query below.
          </div>
        )}
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', color: 'var(--primary)', gap: '1rem' }}>
             <Loader2 size={32} className="spinner" /> Analyzing data and generating comprehensive report...
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleResearch()}
          placeholder="Enter a research topic (e.g. History of Web Assembly, Quantum Computing Applications)..."
          style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(24, 24, 27, 0.8)', color: 'white', outline: 'none', fontSize: '1rem' }}
        />
        <button 
          onClick={handleResearch}
          disabled={loading || !query}
          style={{ background: 'white', color: 'black', border: 'none', borderRadius: '12px', padding: '0 1.5rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s', opacity: loading || !query ? 0.7 : 1 }}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
