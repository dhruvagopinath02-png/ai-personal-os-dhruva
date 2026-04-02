import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, Save, Check } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
}

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const savedNotes = localStorage.getItem('ai-os-notes');
    if (savedNotes) {
      try {
        return JSON.parse(savedNotes);
      } catch (e) {
        console.error("Error parsing saved notes");
      }
    }
    return [
      { id: '1', title: 'Getting Started', content: 'Welcome to your AI Personal OS notes app. You can store your thoughts and structure your research here.', date: new Date().toLocaleDateString() }
    ];
  });
  
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  // Automatically select the first note if none is selected on load
  useEffect(() => {
    if (!currentNote && notes.length > 0) {
      setCurrentNote(notes[0]);
    }
  }, []);

  const saveNotes = () => {
    localStorage.setItem('ai-os-notes', JSON.stringify(notes));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const addNote = () => {
    const newNote = {
      id: Date.now().toString(),
      title: 'New Note',
      content: '',
      date: new Date().toLocaleDateString()
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    setCurrentNote(newNote);
    localStorage.setItem('ai-os-notes', JSON.stringify(updatedNotes)); // Auto-save on creation
  };

  const deleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updatedNotes = notes.filter(n => n.id !== id);
    setNotes(updatedNotes);
    if (currentNote?.id === id) setCurrentNote(updatedNotes.length > 0 ? updatedNotes[0] : null);
    localStorage.setItem('ai-os-notes', JSON.stringify(updatedNotes)); // Auto-save on deletion
  };

  return (
    <div style={{ display: 'flex', height: '100%', gap: '1rem', padding: '2rem' }}>
      {/* Sidebar for Notes list */}
      <div className="glass-panel" style={{ width: '300px', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>My Notes</h2>
          <button onClick={addNote} title="New Note" style={{ background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'transform 0.1s' }} onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'} onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}>
            <Plus size={20} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {notes.map(note => (
            <div 
              key={note.id} 
              onClick={() => setCurrentNote(note)}
              style={{ 
                padding: '1rem', 
                borderRadius: '8px', 
                background: currentNote?.id === note.id ? 'var(--surface)' : 'transparent',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'background 0.2s'
              }}
            >
              <div>
                <h4 style={{ margin: '0 0 0.25rem 0' }}>{note.title}</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--muted)' }}>{note.date}</p>
              </div>
              <button 
                onClick={(e) => deleteNote(note.id, e)}
                style={{ background: 'transparent', border: 'none', color: 'var(--muted)', cursor: 'pointer', padding: '4px' }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Editor Main Area */}
      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
        {currentNote ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                <Edit3 size={24} color="var(--primary)" />
                <input 
                  type="text" 
                  value={currentNote.title}
                  onChange={(e) => {
                    const updated = { ...currentNote, title: e.target.value };
                    setCurrentNote(updated);
                    setNotes(notes.map(n => n.id === currentNote.id ? updated : n));
                  }}
                  style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', fontWeight: 'bold', width: '100%', outline: 'none' }}
                />
              </div>

              {/* Explicit Save Button */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {isSaved && <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem', animation: 'fadeUp 0.3s ease-out' }}><Check size={16} /> Saved</span>}
                <button 
                  onClick={saveNotes}
                  style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'white', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, transition: 'all 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'}
                  onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                >
                  <Save size={18} /> Save Note
                </button>
              </div>

            </div>
            <textarea 
              value={currentNote.content}
              onChange={(e) => {
                const updated = { ...currentNote, content: e.target.value };
                setCurrentNote(updated);
                setNotes(notes.map(n => n.id === currentNote.id ? updated : n));
              }}
              placeholder="Start writing here..."
              style={{ background: 'transparent', border: 'none', color: 'var(--foreground)', fontSize: '1rem', width: '100%', flex: 1, resize: 'none', outline: 'none', fontFamily: 'inherit', lineHeight: '1.6' }}
            />
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--muted)' }}>
            <p>Select a note or create a new one to start writing.</p>
          </div>
        )}
      </div>
    </div>
  );
}
