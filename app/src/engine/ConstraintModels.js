/**
 * Constraint Models
 * Defines the structured data for different types of musical constraints used in the engine.
 */

export class GamakaConstraint {
  constructor(id, startTimeMs, endTimeMs, baseSwaram, toleranceCents = 15) {
    this.constraintId = id;
    this.type = "oscillation";
    this.startTimeMs = startTimeMs;
    this.endTimeMs = endTimeMs;
    this.baseSwaram = baseSwaram;
    this.toleranceCents = toleranceCents;
    
    // Bezier curve definition
    this.curve = {
      controlPoints: [],
      interpolation: "cubic_bezier"
    };
  }

  addControlPoint(t, pitchHz) {
    this.curve.controlPoints.push({ t, pitchHz });
  }
}

export class ThaalamConstraint {
  constructor(id, timeSignature, bpm) {
    this.constraintId = id;
    this.type = "rhythm";
    this.timeSignature = timeSignature; // e.g. "8/4" for Adi Talam
    this.bpm = bpm;
    this.beats = []; // Array of beat objects { timeMs, isAccent }
  }
}

export class EmotionConstraint {
  constructor(id, startTimeMs, endTimeMs, targetEmotion, intensity) {
    this.constraintId = id;
    this.type = "emotion";
    this.startTimeMs = startTimeMs;
    this.endTimeMs = endTimeMs;
    this.targetEmotion = targetEmotion; // e.g., "Sad", "Energetic"
    this.intensity = intensity; // 0.0 to 1.0
  }
}
