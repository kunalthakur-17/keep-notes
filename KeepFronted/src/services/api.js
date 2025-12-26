const API_BASE_URL = '/api/keep';

export const apiService = {
  // GET all notes
  async getNotes() {
    try {
      console.log('Fetching notes from:', API_BASE_URL);
      const response = await fetch(API_BASE_URL);
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`Failed to fetch notes: ${response.status} ${errorText}`);
      }
      
      const data = await response.json();
      console.log('Fetched notes:', data);
      // Backend returns {keeps: [...]} but we need the array
      return data.keeps || data;
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw error;
    }
  },

  // POST create new note
  async createNote(noteData) {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });
      if (!response.ok) {
        throw new Error('Failed to create note');
      }
      const data = await response.json();
      console.log('Created note:', data);
      // Backend returns {keep: {...}} but we need the note object
      return data.keep || data;
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  },

  // PUT update note
  async updateNote(id, noteData) {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(noteData),
      });
      if (!response.ok) {
        throw new Error('Failed to update note');
      }
      const data = await response.json();
      console.log('Updated note:', data);
      // Backend returns {keep: {...}} but we need the note object
      return data.keep || data;
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  },

  // DELETE note
  async deleteNote(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete note');
      }
      return true;
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  },
};
