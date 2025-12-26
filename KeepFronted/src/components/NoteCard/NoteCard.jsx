import React, { useState } from 'react';
import Card from 'react-bootstrap/Card';
import { MoreVertical, Pin, Trash, Edit3, Check, X } from 'lucide-react';

const noteColors = [
  '#ffffff', '#f28b82', '#fbbc04', '#fff475', '#ccff90',
  '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8'
];

function NoteCard({ note, onDelete, onEdit, onTogglePin, onColorChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);
  const [showColorPicker, setShowColorPicker] = useState(false);

  const handleSave = () => {
    onEdit(note._id || note.id, editTitle, editContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(false);
  };

  return (
    <Card 
      className="h-100 shadow-sm position-relative"
      style={{ 
        backgroundColor: note.color || '#ffffff',
        transition: 'all 0.2s ease'
      }}
    >
      <Card.Body className="pb-2">
        <div className="d-flex justify-content-between align-items-start mb-2">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="form-control form-control-sm border-0 bg-transparent fw-bold"
              placeholder="Title"
            />
          ) : (
            <Card.Title className="mb-0 fw-bold">{note.title}</Card.Title>
          )}
          
          <div className="d-flex align-items-center">
            {note.pinned && <Pin className="me-1 text-warning" size={16} fill="currentColor" />}
            <button
              className="btn btn-sm btn-light rounded-circle p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <MoreVertical size={16} />
            </button>
          </div>
        </div>

        {isEditing ? (
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="form-control form-control-sm border-0 bg-transparent resize-none"
            placeholder="Take a note..."
            rows={3}
          />
        ) : (
          <Card.Text className="text-secondary">{note.content}</Card.Text>
        )}

        <div className="d-flex justify-content-between align-items-center mt-2">
          {isEditing ? (
            <div>
              <button
                className="btn btn-sm btn-success me-1"
                onClick={handleSave}
              >
                <Check size={14} />
              </button>
              <button
                className="btn btn-sm btn-secondary"
                onClick={handleCancel}
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <small className="text-muted">
              {note.createdAt ? new Date(note.createdAt).toLocaleDateString() : ''}
            </small>
          )}
        </div>
      </Card.Body>

      {isMenuOpen && (
        <div className="position-absolute top-0 end-0 m-2">
          <div className="bg-white rounded shadow-lg p-2" style={{ zIndex: 1000 }}>
            <button
              className="btn btn-sm btn-light w-100 text-start d-flex align-items-center"
              onClick={() => {
                onTogglePin(note._id || note.id);
                setIsMenuOpen(false);
              }}
            >
              {note.pinned ? <Pin size={14} className="me-2" /> : <Pin size={14} className="me-2" />}
              {note.pinned ? 'Unpin' : 'Pin'}
            </button>
            <button
              className="btn btn-sm btn-light w-100 text-start d-flex align-items-center"
              onClick={() => {
                setIsEditing(true);
                setIsMenuOpen(false);
              }}
            >
              <Edit3 size={14} className="me-2" /> Edit
            </button>
            <button
              className="btn btn-sm btn-light w-100 text-start d-flex align-items-center"
              onClick={() => setShowColorPicker(!showColorPicker)}
            >
              <div className="w-3 h-3 rounded bg-primary me-2"></div> Color
            </button>
            <button
              className="btn btn-sm btn-light w-100 text-start d-flex align-items-center text-danger"
              onClick={() => {
                onDelete(note._id || note.id);
                setIsMenuOpen(false);
              }}
            >
              <Trash size={14} className="me-2" /> Delete
            </button>
          </div>
          
          {showColorPicker && (
            <div className="bg-white rounded shadow-lg p-2 mt-1">
              <div className="d-flex flex-wrap gap-1">
                {noteColors.map((color) => (
                  <button
                    key={color}
                    className="btn btn-sm p-1 rounded"
                    style={{ backgroundColor: color, border: '1px solid #ddd' }}
                    onClick={() => {
                      onColorChange(note._id || note.id, color);
                      setShowColorPicker(false);
                      setIsMenuOpen(false);
                    }}
                  >
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: color }}></div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export default NoteCard;
