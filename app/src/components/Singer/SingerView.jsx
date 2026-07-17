import React, { useState } from 'react';
import PerformanceHUD from './PerformanceHUD';
import FeedbackVisualizer from './FeedbackVisualizer';
import LiveVocalTrace from './LiveVocalTrace';

export default function SingerView({ baseHz, constraints }) {
  const [isRecording, setIsRecording] = useState(false);
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%' }}>
      
      <PerformanceHUD isRecording={isRecording} setIsRecording={setIsRecording} />

      {/* Main HUD Canvas Area */}
      <div className="view-area" style={{ margin: '0 10px 10px 10px', border: '1px solid rgba(102, 252, 241, 0.2)', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
        
        <FeedbackVisualizer isRecording={isRecording} />
        <LiveVocalTrace baseHz={baseHz} constraints={constraints} isRecording={isRecording} />
        
      </div>
    </div>
  );
}
