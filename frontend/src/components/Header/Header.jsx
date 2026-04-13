import './Header.css';
import { DocumentIcon, StatusDotIcon } from '../icons/Icons';

export default function Header({ connected = false }) {
  return (
    <header className="app-header">
      <div className="header-left">
        <div className="header-logo">
          <DocumentIcon size={28} />
          <span>Document Tracking</span>
        </div>
      </div>
      <div className="header-right">
        <span className={`status-indicator ${connected ? 'connected' : 'disconnected'}`}>
          <StatusDotIcon size={8} active={connected} />
          {connected ? 'Live' : 'Offline'}
        </span>
      </div>
    </header>
  );
}
