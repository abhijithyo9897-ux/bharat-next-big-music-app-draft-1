import React from 'react';

export default function FeedbackVisualizer({ isRecording }) {
  if (!isRecording) return null;
  
  return (
    <div className="hud-overlay">
      <div className="feedback-text feedback-good">PERFECT MATCH</div>
    </div>
  );
}
