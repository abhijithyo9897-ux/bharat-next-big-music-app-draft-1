import React from 'react';

export default function PerformanceHUD({ isRecording, setIsRecording }) {
  return (
    <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', margin: '10px' }}>
      <div>
        <h3 style={{ margin: 0 }}>Singer Performance HUD</h3>
        <span style={{ fontSize: '0.8em', color: 'var(--text-main)' }}>Match the Ghost Trace</span>
      </div>
      <div>
        <button 
          style={{ 
            backgroundColor: isRecording ? 'var(--trace-live-bad)' : 'var(--trace-live-good)',
            color: '#000',
            fontWeight: 'bold'
          }}
          onClick={() => setIsRecording(!isRecording)}
        >
          {isRecording ? "STOP SESSION" : "START SINGING"}
        </button>
      </div>
    </div>
  );
}
