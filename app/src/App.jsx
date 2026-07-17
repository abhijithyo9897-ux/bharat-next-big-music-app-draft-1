import React, { useState } from 'react';
import DirectorView from './components/Director/DirectorView';
import SingerView from './components/Singer/SingerView';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('director');
  const [baseHz, setBaseHz] = useState(138.59); // C#3
  
  // Shared global state mockup
  const [constraints, setConstraints] = useState([]);

  return (
    <div className="app-container">
      <header className="top-bar glass-panel">
        <div className="logo">
          <h2>Bharat Studio</h2>
        </div>
        <div className="global-controls">
          <label>Base Sa (Hz): </label>
          <input 
            type="number" 
            value={baseHz} 
            onChange={e => setBaseHz(parseFloat(e.target.value))}
            step="0.01"
            style={{background: 'var(--panel-bg)', color: 'white', border: 'none', padding: '5px', borderRadius: '4px', marginRight: '20px'}}
          />
        </div>
        <div className="view-toggle">
          <button 
            onClick={() => setCurrentView('director')}
            style={{ backgroundColor: currentView === 'director' ? 'var(--accent-cyan-dim)' : ''}}
          >
            Director View
          </button>
          <button 
            onClick={() => setCurrentView('singer')}
            style={{ backgroundColor: currentView === 'singer' ? 'var(--accent-cyan-dim)' : ''}}
          >
            Singer View
          </button>
        </div>
      </header>

      <main className="main-content">
        {currentView === 'director' ? (
          <DirectorView 
            baseHz={baseHz} 
            constraints={constraints} 
            setConstraints={setConstraints} 
          />
        ) : (
          <SingerView 
            baseHz={baseHz} 
            constraints={constraints} 
          />
        )}
      </main>
    </div>
  );
}

export default App;
