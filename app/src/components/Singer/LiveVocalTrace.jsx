import React, { useRef, useEffect, useState } from 'react';

export default function LiveVocalTrace({ baseHz, constraints, isRecording }) {
  const canvasRef = useRef(null);
  const [playheadX, setPlayheadX] = useState(0);

  useEffect(() => {
    let animationFrameId;
    
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Draw background
      ctx.fillStyle = '#050608';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Ghost Traces (Scrolling from right to left)
      constraints.forEach(constraint => {
        if (constraint.type === 'oscillation' && constraint.curve.controlPoints.length > 0) {
          
          // Draw Halo
          ctx.beginPath();
          ctx.moveTo(constraint.curve.controlPoints[0].x, constraint.curve.controlPoints[0].y);
          constraint.curve.controlPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
          ctx.strokeStyle = 'var(--trace-halo)';
          ctx.lineWidth = constraint.toleranceCents * 2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Draw Trace
          ctx.beginPath();
          ctx.moveTo(constraint.curve.controlPoints[0].x, constraint.curve.controlPoints[0].y);
          constraint.curve.controlPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
          ctx.strokeStyle = 'var(--trace-ghost)';
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      });

      // If recording, simulate the playhead line moving
      if (isRecording) {
        setPlayheadX(prev => (prev + 2) % canvas.width);
        
        // Draw Playhead
        ctx.beginPath();
        ctx.moveTo(playheadX, 0);
        ctx.lineTo(playheadX, canvas.height);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Simulate Singer Live Vocal Trace (A sine wave)
        ctx.beginPath();
        for (let i = 0; i < playheadX; i++) {
          const y = (canvas.height / 2) + Math.sin(i * 0.05) * 50;
          if (i === 0) ctx.moveTo(i, y);
          else ctx.lineTo(i, y);
        }
        ctx.strokeStyle = 'var(--trace-live-good)';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        setPlayheadX(0); // Reset
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [constraints, isRecording, playheadX]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
}
