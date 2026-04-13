import { useState } from 'react';
import Button from '../shared/Button';
import EditModule from '../EditModule/EditModule';
import { EditIcon, EyeIcon } from '../icons/Icons';
import './DocumentCard.css';

export default function DocumentCard({ doc, onSelect, onDocumentUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleView = (e) => {
    e.stopPropagation();
    onSelect(doc);
  };

  const handleSaveEdit = (updatedDoc) => {
    setIsEditing(false);
    onDocumentUpdate?.(updatedDoc);
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <>
      <div className="document-card" onClick={() => onSelect(doc)}>
        <h3 className="card-title">{doc.filename}</h3>
        
        <span className="label-badge" style={{ backgroundColor: doc.color || '#FF6B6B' }}>
          {doc.label}
        </span>

        <div className="card-actions">
          <button 
            className="card-action-button card-view-button" 
            onClick={handleView}
            aria-label="View document"
            title="View document"
            type="button"
          >
            <EyeIcon size={18} />
          </button>

          <button 
            className="card-action-button card-edit-button" 
            onClick={handleEdit}
            aria-label="Edit document"
            title="Edit document"
            type="button"
          >
            <EditIcon size={18} />
          </button>
        </div>
      </div>

      {isEditing && (
        <EditModule
          document={doc}
          onSave={handleSaveEdit}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </>
  );
}
