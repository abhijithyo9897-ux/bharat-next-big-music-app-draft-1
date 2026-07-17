import React, { useRef, useEffect, useState } from 'react';
import { ShrutiEngine } from '../../engine/ShrutiEngine';
import { GamakaConstraint } from '../../engine/ConstraintModels';

export default function GridCanvas({ baseHz, activeTool, constraints, setConstraints }) {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState([]); // Temporary path while drawing

  // Initialize engine
  const engine = new ShrutiEngine(baseHz);

  const drawGrid = (ctx, width, height) => {
    ctx.clearRect(0, 0, width, height);
    
    // Draw background
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, width, height);

    const gridLines = engine.generateShrutiGrid(height);

    // Draw 22-Shruti Grid
    gridLines.forEach(line => {
      // Accentuate primary notes (Sa, Pa)
      const isPrimary = line.name.includes("Sa") || line.name.includes("Pa");
      
      ctx.beginPath();
      ctx.moveTo(0, line.yPosition);
      ctx.lineTo(width, line.yPosition);
      ctx.strokeStyle = isPrimary ? 'rgba(102, 252, 241, 0.4)' : 'rgba(102, 252, 241, 0.1)';
      ctx.lineWidth = isPrimary ? 2 : 1;
      ctx.stroke();

      // Draw label
      ctx.fillStyle = isPrimary ? 'rgba(102, 252, 241, 0.8)' : 'rgba(255, 255, 255, 0.3)';
      ctx.font = '10px Inter';
      ctx.fillText(`${line.name} (${line.hz.toFixed(1)}Hz)`, 10, line.yPosition - 5);
    });
  };

  const drawTraces = (ctx) => {
    // Draw finalized constraints
    constraints.forEach(constraint => {
      if (constraint.type === 'oscillation' && constraint.curve.controlPoints.length > 0) {
        // Draw Halo (Tolerance)
        ctx.beginPath();
        ctx.moveTo(constraint.curve.controlPoints[0].x, constraint.curve.controlPoints[0].y);
        constraint.curve.controlPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.strokeStyle = 'var(--trace-halo)';
        ctx.lineWidth = constraint.toleranceCents * 2; // Visual representation of tolerance
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Draw Center Ghost Trace
        ctx.beginPath();
        ctx.moveTo(constraint.curve.controlPoints[0].x, constraint.curve.controlPoints[0].y);
        constraint.curve.controlPoints.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.strokeStyle = 'var(--trace-ghost)';
        ctx.lineWidth = 4;
        ctx.stroke();
      }
    });

    // Draw active drawing path
    if (currentPath.length > 0) {
      ctx.beginPath();
      ctx.moveTo(currentPath[0].x, currentPath[0].y);
      currentPath.forEach(pt => ctx.lineTo(pt.x, pt.y));
      ctx.strokeStyle = '#fff'; // Temporary drawing line
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const renderCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set actual size in memory (scaled to match display size)
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    drawGrid(ctx, canvas.width, canvas.height);
    drawTraces(ctx);
  };

  // Re-render when dependencies change
  useEffect(() => {
    renderCanvas();
    window.addEventListener('resize', renderCanvas);
    return () => window.removeEventListener('resize', renderCanvas);
  }, [baseHz, constraints, currentPath]);

  // Mouse Interaction Handlers
  const handleMouseDown = (e) => {
    if (activeTool !== 'draw') return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setIsDrawing(true);
    setCurrentPath([{ x, y }]);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCurrentPath(prev => [...prev, { x, y }]);
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    if (currentPath.length > 5) {
      // Save constraint
      const newConstraint = new GamakaConstraint(
        `trace_${Date.now()}`, 
        0, 1000, 'Sa', 20
      );
      // Map screen coordinates back to control points
      // In a real app, X would be Time, Y would be Pitch
      newConstraint.curve.controlPoints = currentPath;
      
      setConstraints(prev => [...prev, newConstraint]);
    }
    setCurrentPath([]);
  };

  return (
    <div className="canvas-container">
      <canvas 
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: activeTool === 'draw' ? 'crosshair' : 'default' }}
      />
    </div>
  );
}
