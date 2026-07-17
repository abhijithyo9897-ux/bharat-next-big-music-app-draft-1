import React, { useState } from 'react';
import GridCanvas from './GridCanvas';
import TraceEditor from './TraceEditor';
import Timeline from './Timeline';
import { ComponentRegistry } from '../../engine/ComponentRegistry';

export default function DirectorView({ baseHz, constraints, setConstraints }) {
  const [activeTool, setActiveTool] = useState('draw'); // draw, select, halo

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      {/* Sidebar / Toolbox */}
      <div className="sidebar glass-panel" style={{ margin: '10px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3>Director Toolbox</h3>
        
        <TraceEditor activeTool={activeTool} setActiveTool={setActiveTool} />

        <div>
          <h4>Active Components</h4>
          <div style={{ fontSize: '0.85em', color: 'var(--text-main)', marginTop: '10px' }}>
            {ComponentRegistry.indianClassicalPitch.slice(0, 5).map(c => (
              <div key={c} style={{ padding: '2px 0' }}>• {c} Tracker Active</div>
            ))}
            <div style={{ fontStyle: 'italic', marginTop: '5px' }}>...and 245 more loaded.</div>
          </div>
        </div>
        
        <div>
          <h4>Simulation Controls</h4>
          <button style={{ width: '100%' }} onClick={() => setConstraints([])}>Clear Traces</button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="view-area" style={{ margin: '10px 10px 10px 0', border: '1px solid rgba(102, 252, 241, 0.2)', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Timeline />
        <GridCanvas 
          baseHz={baseHz} 
          activeTool={activeTool} 
          constraints={constraints}
          setConstraints={setConstraints}
        />
      </div>
    </div>
  );
}
