import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function DashboardPage() {
  const navigate = useNavigate();
  // State for the list of notes
  const [notes, setNotes] = useState([]);
  
  // State for the "create new note" form
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');

  // State for the "edit note" modal
  const [editingNote, setEditingNote] = useState(null); // Holds the note being edited
  const [updatedTitle, setUpdatedTitle] = useState('');
  const [updatedContent, setUpdatedContent] = useState('');

  const [error, setError] = useState('');

  // --- 1. READ: Fetch notes when the component loads ---
  useEffect(() => {
    const fetchNotes = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        const response = await fetch('http://localhost:5001/api/notes', {
          headers: { 'x-auth-token': token },
        });
        if (!response.ok) throw new Error('Failed to fetch notes');
        const data = await response.json();
        setNotes(data);
      } catch (err) {
        setError('Could not fetch notes.');
      }
    };
    fetchNotes();
  }, [navigate]);

  // --- 2. CREATE: Handle creating a new note ---
  const handleCreateNote = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5001/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ title: newNoteTitle, content: newNoteContent }),
      });
      if (!response.ok) throw new Error('Failed to create note');
      const newNote = await response.json();
      setNotes([newNote, ...notes]); // Add to list
      setNewNoteTitle(''); // Clear form
      setNewNoteContent(''); // Clear form
    } catch (err) {
      setError('Could not create note.');
    }
  };

  // --- 3. DELETE: Handle deleting a note ---
  const handleDeleteNote = async (id) => {
    setError(''); // Clear previous errors
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5001/api/notes/${id}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token },
      });
      if (!response.ok) throw new Error('Failed to delete note');
      setNotes(notes.filter((note) => note._id !== id)); // Remove from list
    } catch (err) {
      setError('Could not delete note.');
    }
  };

  // --- 4. UPDATE: Handle editing and updating a note ---
  const handleEditClick = (note) => {
    setEditingNote(note);
    setUpdatedTitle(note.title);
    setUpdatedContent(note.content);
  };

  const handleUpdateNote = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5001/api/notes/${editingNote._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ title: updatedTitle, content: updatedContent }),
      });
      if (!response.ok) throw new Error('Failed to update note');
      const updatedNote = await response.json();
      setNotes(notes.map((note) => (note._id === updatedNote._id ? updatedNote : note))); // Update in list
      setEditingNote(null); // Close the modal
    } catch (err) {
      setError('Could not update note.');
    }
  };

  // --- Handle user logout ---
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Notes</h1>
        <button onClick={handleLogout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Logout</button>
      </div>

      {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}

      {/* Create Note Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">Create a New Note</h2>
        <form onSubmit={handleCreateNote}>
          <div className="mb-4">
            <input
              type="text"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Note Title"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <textarea
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Note Content..."
              rows="3"
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* Notes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <div key={note._id} className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">{note.title}</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
            </div>
            <div className="flex justify-end mt-4">
              <button onClick={() => handleEditClick(note)} className="text-sm font-medium text-blue-500 hover:text-blue-700 mr-4">Edit</button>
              <button onClick={() => handleDeleteNote(note._id)} className="text-sm font-medium text-red-500 hover:text-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Note Modal */}
      {editingNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Edit Note</h2>
            <form onSubmit={handleUpdateNote}>
              <input type="text" value={updatedTitle} onChange={(e) => setUpdatedTitle(e.target.value)} className="shadow border rounded w-full py-2 px-3 mb-4"/>
              <textarea value={updatedContent} onChange={(e) => setUpdatedContent(e.target.value)} className="shadow border rounded w-full py-2 px-3 mb-4" rows="4"></textarea>
              <div className="flex justify-end">
                <button type="button" onClick={() => setEditingNote(null)} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2">Cancel</button>
                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;