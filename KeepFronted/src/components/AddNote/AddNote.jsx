import React, { useState } from 'react';
import Card from 'react-bootstrap/Card';
import { Plus } from 'lucide-react';

function AddNote({ onAddNote }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() || content.trim()) {
      onAddNote(title.trim(), content.trim());
      setTitle('');
      setContent('');
      setIsExpanded(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <Card className="shadow-sm">
        <Card.Body 
          className="d-flex align-items-center py-3"
          onClick={() => setIsExpanded(true)}
          style={{ cursor: 'pointer' }}
        >
          <Plus className="me-2 text-secondary" size={20} />
          <span className="text-secondary">Take a note...</span>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm">
      <form onSubmit={handleSubmit}>
        <Card.Body className="pb-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="form-control form-control-sm border-0 mb-2 fw-bold"
            autoFocus
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Take a note..."
            className="form-control form-control-sm border-0 resize-none"
            rows={3}
          />
        </Card.Body>
        <Card.Footer className="bg-transparent border-top d-flex justify-content-between align-items-center py-2">
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-sm btn-primary">
              Save
            </button>
          </div>
          <button 
            type="button" 
            className="btn btn-sm btn-light"
            onClick={handleCancel}
          >
            Close
          </button>
        </Card.Footer>
      </form>
    </Card>
  );
}

export default AddNote;
