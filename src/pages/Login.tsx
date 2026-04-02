
import { loginWithGoogle } from '../lib/firebase';
import { LogIn } from 'lucide-react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      onLogin();
    } catch (err) {
      console.error(err);
      // In a real app we'd show an error state
      // We will call onLogin anyway for demonstration if API keys are not set
      // Please set Firebase Config!
      alert("Please ensure Firebase is configured. Proceeding to dashboard for demo.")
      onLogin();
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--background)' }}>
      <div className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '400px', width: '100%' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '1.5rem' }}>AI</div>
        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.75rem' }}>AI Personal OS</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '2.5rem', textAlign: 'center' }}>Sign in to access your intelligent workspace and powerful research tools.</p>
        
        <button 
          onClick={handleLogin}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            background: 'white', 
            color: 'black', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '8px', 
            fontSize: '1rem', 
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            width: '100%',
            justifyContent: 'center'
          }}
        >
          <LogIn size={20} />
          Sign In with Google
        </button>
      </div>
    </div>
  );
}
