import { useState } from 'react';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import ArchivePage from './components/ArchivePage/ArchivePage';
import UploadModal from './components/EditModule/UploadModal';
import './App.css';

function App() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadKey, setUploadKey] = useState(0);
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'archive'

  const handleUploadSuccess = (newDoc) => {
    // Reset upload modal and refresh dashboard
    setUploadKey(prev => prev + 1);
    setIsUploadOpen(false);
  };

  return (
    <div className="app">
      <Header 
        connected={false}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      {currentView === 'dashboard' ? (
        <Dashboard onUploadClick={() => setIsUploadOpen(true)} />
      ) : (
        <ArchivePage onBackClick={() => setCurrentView('dashboard')} />
      )}
      <UploadModal
        key={uploadKey}
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onSuccess={handleUploadSuccess}
      />
    </div>
  );
}

export default App;
