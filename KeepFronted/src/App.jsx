import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import NotesGrid from './components/NotesGrid/NotesGrid';
import NoteCard from './components/NoteCard/NoteCard';
import AddNote from './components/AddNote/AddNote';
import { apiService } from './services/api';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load notes from API on mount
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedNotes = await apiService.getNotes();
      setNotes(fetchedNotes);
    } catch (err) {
      setError('Failed to load notes. Please try again.');
      console.error('Load notes error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (title, content) => {
    try {
      const newNote = await apiService.createNote({
        title,
        content,
        pinned: false,
        color: '#ffffff'
      });
      setNotes([newNote, ...notes]);
    } catch (err) {
      setError('Failed to create note. Please try again.');
      console.error('Add note error:', err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await apiService.deleteNote(id);
      setNotes(notes.filter(note => note._id !== id && note.id !== id));
    } catch (err) {
      setError('Failed to delete note. Please try again.');
      console.error('Delete note error:', err);
    }
  };

  const editNote = async (id, title, content) => {
    try {
      const noteToUpdate = notes.find(note => (note._id || note.id) === id);
      if (noteToUpdate) {
        const updatedNote = await apiService.updateNote(
          noteToUpdate._id || note.id, 
          {
            ...noteToUpdate,
            title,
            content
          }
        );
        setNotes(notes.map(note => 
          (note._id || note.id) === id ? updatedNote : note
        ));
      }
    } catch (err) {
      setError('Failed to update note. Please try again.');
      console.error('Edit note error:', err);
    }
  };

  const togglePin = async (id) => {
    try {
      const noteToUpdate = notes.find(note => (note._id || note.id) === id);
      if (noteToUpdate) {
        const updatedNote = await apiService.updateNote(
          noteToUpdate._id || note.id, 
          {
            ...noteToUpdate,
            pinned: !noteToUpdate.pinned
          }
        );
        setNotes(notes.map(note => 
          (note._id || note.id) === id ? updatedNote : note
        ));
      }
    } catch (err) {
      setError('Failed to update note. Please try again.');
      console.error('Toggle pin error:', err);
    }
  };

  const changeNoteColor = async (id, color) => {
    try {
      const noteToUpdate = notes.find(note => (note._id || note.id) === id);
      if (noteToUpdate) {
        const updatedNote = await apiService.updateNote(
          noteToUpdate._id || note.id, 
          {
            ...noteToUpdate,
            color
          }
        );
        setNotes(notes.map(note => 
          (note._id || note.id) === id ? updatedNote : note
        ));
      }
    } catch (err) {
      setError('Failed to update note color. Please try again.');
      console.error('Change color error:', err);
    }
  };

  // Filter notes based on search term
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort notes: pinned first, then by creation date (newest first)
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });

  if (loading) {
    return (
      <div className="min-vh-100 bg-light d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      {error && (
        <div className="container-fluid px-4 py-2">
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        </div>
      )}
      
      <main className="container-fluid px-4 py-4">
        <div className="row">
          <div className="col-12">
            <AddNote onAddNote={addNote} />
          </div>
        </div>
        
        {sortedNotes.length > 0 && (
          <div className="row mt-4">
            <div className="col-12">
              <NotesGrid>
                {sortedNotes.map((note) => (
                  <NoteCard
                    key={note._id || note.id}
                    note={note}
                    onDelete={deleteNote}
                    onEdit={editNote}
                    onTogglePin={togglePin}
                    onColorChange={changeNoteColor}
                  />
                ))}
              </NotesGrid>
            </div>
          </div>
        )}
        
        {sortedNotes.length === 0 && !loading && (
          <div className="text-center mt-5">
            <p className="text-muted">
              {searchTerm ? `No notes found matching "${searchTerm}"` : 'No notes yet. Create your first note!'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App
