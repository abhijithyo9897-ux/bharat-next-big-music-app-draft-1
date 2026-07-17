import React from 'react';

export default function Timeline() {
  return (
    <div className="timeline-container" style={{ 
      height: '60px', 
      background: 'rgba(255, 255, 255, 0.05)', 
      borderBottom: '1px solid rgba(102, 252, 241, 0.2)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 10px',
      fontSize: '12px',
      color: 'var(--text-main)'
    }}>
      <div style={{ marginRight: '20px' }}>Global Timeline</div>
      <div style={{ flex: 1, position: 'relative', height: '10px', background: 'rgba(0,0,0,0.5)', borderRadius: '5px' }}>
        {/* Mock timeline markers */}
        <div style={{ position: 'absolute', left: '0%', width: '2px', height: '100%', background: 'var(--accent-cyan)' }}></div>
        <div style={{ position: 'absolute', left: '25%', width: '1px', height: '100%', background: '#444' }}></div>
        <div style={{ position: 'absolute', left: '50%', width: '1px', height: '100%', background: '#444' }}></div>
        <div style={{ position: 'absolute', left: '75%', width: '1px', height: '100%', background: '#444' }}></div>
      </div>
    </div>
  );
}
