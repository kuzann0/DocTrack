import { useState } from 'react';
import Header from './components/Header/Header';
import Dashboard from './components/Dashboard/Dashboard';
import UploadModal from './components/EditModule/UploadModal';
import './App.css';

function App() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadKey, setUploadKey] = useState(0);

  const handleUploadSuccess = (newDoc) => {
    // Reset upload modal and refresh dashboard
    setUploadKey(prev => prev + 1);
    setIsUploadOpen(false);
  };

  return (
    <div className="app">
      <Header connected={false} />
      <Dashboard onUploadClick={() => setIsUploadOpen(true)} />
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
