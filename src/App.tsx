import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Notes from './pages/Notes';
import YoutubeSummarizer from './pages/YoutubeSummarizer';
import DeepResearch from './pages/DeepResearch';
import { Home as HomeIcon, FileText, Youtube as YtIcon, BookOpen, LogOut } from 'lucide-react';

function Home() {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Hero Section */}
      <div className="hero-animate" style={{ textAlign: 'center', marginTop: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '4rem', fontWeight: 800, margin: '0 0 1rem 0', letterSpacing: '-1px' }}>
          Your <span className="text-gradient-primary">Intelligent</span> Workspace
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Supercharge your productivity with a unified operating system powered by next-generation artificial intelligence.
        </p>
      </div>

      {/* Dashboard Grid */}
      <div className="hero-animate" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', animationDelay: '0.2s' }}>
        
        {/* Notes Card */}
        <Link to="/notes" className="glass-panel" style={{ padding: '3rem 2rem', textDecoration: 'none', color: 'white', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div style={{ background: 'rgba(244, 63, 94, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <FileText color="var(--primary)" size={28} />
          </div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: 600 }}>Notes App</h3>
          <p style={{ color: 'var(--muted)', margin: 0, lineHeight: 1.6, flex: 1 }}>Organize your thoughts and sync seamlessly with cloud storage.</p>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.5px' }}>
            OPEN TOOL &rarr;
          </div>
        </Link>

        {/* YouTube Summarizer Card */}
        <Link to="/youtube" className="glass-panel" style={{ padding: '3rem 2rem', textDecoration: 'none', color: 'white', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div style={{ background: 'rgba(244, 63, 94, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <YtIcon color="var(--primary)" size={28} />
          </div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: 600 }}>YouTube Summarizer</h3>
          <p style={{ color: 'var(--muted)', margin: 0, lineHeight: 1.6, flex: 1 }}>Extract key insights instantly from any video in seconds.</p>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.5px' }}>
            OPEN TOOL &rarr;
          </div>
        </Link>

        {/* Deep Research Card */}
        <Link to="/research" className="glass-panel" style={{ padding: '3rem 2rem', textDecoration: 'none', color: 'white', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          <div style={{ background: 'rgba(244, 63, 94, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <BookOpen color="var(--primary)" size={28} />
          </div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: 600 }}>Deep Research</h3>
          <p style={{ color: 'var(--muted)', margin: 0, lineHeight: 1.6, flex: 1 }}>Get an AI-powered deep dive into any complex topics effortlessly.</p>
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.5px' }}>
            OPEN TOOL &rarr;
          </div>
        </Link>
        
      </div>
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Note: we're mocking actual auth persistence for the demo flow.
  // When Firebase connects successfully, you should subscribe to onAuthStateChanged(auth, user => {})
  
  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <aside style={{ 
          width: '260px', 
          borderRight: '1px solid var(--border)', 
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--surface)',
          zIndex: 10
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 0 15px rgba(244,63,94,0.4)' }}>AI</div>
            <h2 style={{ margin: 0, fontSize: '1.2rem', letterSpacing: '0.5px' }}>OS</h2>
          </div>
          
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
            <Link to="/" className="sidebar-link"><HomeIcon size={18} /> Dashboard</Link>
            <Link to="/notes" className="sidebar-link"><FileText size={18} /> Notes</Link>
            <Link to="/youtube" className="sidebar-link"><YtIcon size={18} /> YT Summarizer</Link>
            <Link to="/research" className="sidebar-link"><BookOpen size={18} /> Deep Research</Link>
          </nav>

          <button 
            onClick={() => setIsAuthenticated(false)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--muted)', border: 'none', padding: '0.75rem', cursor: 'pointer', borderRadius: '8px', marginTop: 'auto', transition: 'color 0.2s', width: '100%' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'white'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--muted)'}
          >
            <LogOut size={18} /> Sign Out
          </button>
        </aside>
        
        {/* Main Content */}
        <main style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/youtube" element={<YoutubeSummarizer />} />
            <Route path="/research" element={<DeepResearch />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
      <style>
        {`
          .sidebar-link {
            color: var(--muted);
            text-decoration: none;
            padding: 0.875rem 1rem;
            border-radius: 8px;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-weight: 500;
          }
          .sidebar-link:hover {
            background: rgba(255,255,255,0.05);
            color: white;
          }
          .spinner {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </Router>
  );
}

export default App;
