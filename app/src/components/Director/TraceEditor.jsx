import React from 'react';

export default function TraceEditor({ activeTool, setActiveTool }) {
  return (
    <div>
      <h4>Trace & Halo Editor Tools</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '10px' }}>
        <button 
          style={{ backgroundColor: activeTool === 'draw' ? 'var(--accent-cyan-dim)' : '' }}
          onClick={() => setActiveTool('draw')}
        >
          Draw Ghost Trace (Gamaka Bezier)
        </button>
        <button 
          style={{ backgroundColor: activeTool === 'halo' ? 'var(--accent-cyan-dim)' : '' }}
          onClick={() => setActiveTool('halo')}
        >
          Paint Tolerance Halo
        </button>
        <button 
          style={{ backgroundColor: activeTool === 'select' ? 'var(--accent-cyan-dim)' : '' }}
          onClick={() => setActiveTool('select')}
        >
          Select / Edit Constraints
        </button>
      </div>
    </div>
  );
}
