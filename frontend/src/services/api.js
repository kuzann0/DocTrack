import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Document endpoints
export const documentAPI = {
  // Upload a document
  upload: async (file, metadata) => {
    const formData = new FormData();
    formData.append('document', file);
    formData.append('person', metadata.person || '');
    formData.append('subject', metadata.subject || '');
    formData.append('remarks', metadata.remarks || '');
    formData.append('label', metadata.label || 'Pending');
    formData.append('color', metadata.color || '#FF6B6B');

    return api.post('/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Get all documents with optional filters
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
    if (filters.dateTo) params.append('dateTo', filters.dateTo);
    if (filters.person) params.append('person', filters.person);
    if (filters.subject) params.append('subject', filters.subject);

    return api.get(`/documents${params.toString() ? '?' + params : ''}`);
  },

  // Get single document details
  getOne: async (docId) => {
    return api.get(`/documents/${docId}`);
  },

  // Get document edit history
  getHistory: async (docId) => {
    return api.get(`/documents/${docId}/history`);
  },

  // Update document metadata
  update: async (docId, data) => {
    return api.put(`/documents/${docId}`, data);
  },

  // Delete document
  delete: async (docId) => {
    return api.delete(`/documents/${docId}`);
  },

  // Archive document
  archive: async (docId) => {
    return api.post(`/documents/${docId}/archive`);
  },

  // Unarchive document
  unarchive: async (docId) => {
    return api.post(`/documents/${docId}/unarchive`);
  },

  // Get archived documents
  getArchived: async () => {
    return api.get('/documents/archived');
  },
};

export default api;
