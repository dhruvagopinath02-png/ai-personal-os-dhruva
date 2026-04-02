import { useState } from 'react';
import { Youtube, Search, Loader2 } from 'lucide-react';
import { summarizeText } from '../lib/gemini';

export default function YoutubeSummarizer() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');

  const handleSummarize = async () => {
    if (!url) return;
    setLoading(true);
    setSummary('');

    try {
      // In a real scenario, you would fetch the YouTube transcript here.
      // Since fetching YouTube transcripts directly from the browser has CORS issues, 
      // we'll simulate it by passing the URL to Gemini, noting its capable web knowledge
      const promptContext = `Please summarize the key points of the YouTube video at this link: ${url}. If you cannot access the video directly, please acknowledge it and provide whatever context you gather from the ID/Title if possible.`;
      
      const result = await summarizeText(promptContext);
      setSummary(result);
    } catch (err: any) {
      console.error(err);
      setSummary(`Error summarizing video. Ensure you have a valid Gemini API Key set up. \n\nDetails: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Youtube size={32} color="#f00" />
        <h1 style={{ margin: 0 }}>YouTube Summarizer</h1>
      </div>
      
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
        Paste a YouTube URL below, and Gemini AI will extract the key insights for you in seconds.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'rgba(24, 24, 27, 0.8)', color: 'white', outline: 'none', fontSize: '1rem' }}
        />
        <button 
          onClick={handleSummarize}
          disabled={loading || !url}
          style={{ background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '12px', padding: '0 2rem', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'opacity 0.2s', opacity: loading || !url ? 0.7 : 1 }}
        >
          {loading ? <Loader2 className="spinner" size={20} /> : <Search size={20} />}
          Summarize
        </button>
      </div>

      {summary && (
        <div className="glass-panel" style={{ padding: '2rem', flex: 1, overflowY: 'auto' }}>
          <h3 style={{ margin: '0 0 1rem 0' }}>AI Summary</h3>
          <div style={{ lineHeight: '1.8', whiteSpace: 'pre-wrap', color: 'var(--foreground)' }}>
            {summary}
          </div>
        </div>
      )}
    </div>
  );
}
