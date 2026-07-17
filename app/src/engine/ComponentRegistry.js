/**
 * ComponentRegistry
 * The Master Ontology tracking all 250+ properties as defined in the architectural specification.
 */

export const ComponentRegistry = {
  projectManagement: [
    "Project", "Album", "Movie", "Episode", "Song", "Version", "Language", 
    "Genre", "Mood", "Scene reference", "Story reference", "Cue sheet", 
    "Revision history", "Timeline", "Session management"
  ],
  timelineComponents: [
    "Global timeline", "Beat timeline", "Bar timeline", "Timecode", "Marker", 
    "Loop region", "Punch-in/out", "Track lanes", "Sections", "Cue points", 
    "Automation lanes", "Arrangement view"
  ],
  rhythm: [
    "BPM", "Tempo map", "Tempo automation", "Groove", "Swing", "Pulse", 
    "Beat", "Meter", "Time signature", "Downbeat", "Upbeat", "Syncopation", 
    "Subdivision", "Polyrhythm", "Cross rhythm", "Accent"
  ],
  indianClassicalRhythm: [
    "Tala", "Avartan", "Matra", "Vibhag", "Sam", "Khali", "Tali", "Layakari", 
    "Vilambit", "Madhya", "Drut", "Ati Drut", "Jati", "Nadai", "Korvai", 
    "Mohra", "Theka", "Gati"
  ],
  pitch: [
    "Fundamental frequency", "Pitch contour", "Pitch deviation", "Pitch stability", 
    "Pitch bend", "Vibrato", "Glide", "Portamento", "Pitch correction", 
    "Pitch drift", "Intonation", "Octave", "Register"
  ],
  indianClassicalPitch: [
    "Shruti", "Swara", "Saptak", "Arohana", "Avarohana", "Pakad", "Nyas Swara", 
    "Vadi", "Samvadi", "Anuvadi", "Vivadi", "Gamaka", "Meend", "Kan Swara", 
    "Andolan", "Sparsha", "Krintan", "Murki", "Khatka", "Kampita"
  ],
  ragaComponents: [
    "Raga", "Thaat", "Melakarta", "Janya", "Chalan", "Prayog", 
    "Characteristic phrases", "Mood", "Time theory", "Season", 
    "Ornament rules", "Forbidden notes"
  ],
  harmony: [
    "Scale", "Key", "Chord", "Chord progression", "Inversion", "Cadence", 
    "Voice leading", "Harmony tension", "Resolution", "Counterpoint", 
    "Polyphony", "Homophony"
  ],
  melody: [
    "Phrase", "Motif", "Theme", "Sequence", "Interval", "Leap", 
    "Stepwise motion", "Repetition", "Ornamentation", "Hook"
  ],
  voiceAnalysis: [
    "Vocal range", "Tessitura", "Vocal type", "Breath capacity", "Breath points", 
    "Formants", "Resonance", "Timbre", "Nasality", "Brightness", "Warmth", 
    "Energy", "Projection", "Loudness", "Dynamics", "Expression", "Emotion", 
    "Vibrato", "Falsetto", "Head voice", "Chest voice", "Mixed voice", 
    "Whisper", "Belt", "Growl", "Fry", "Sustain", "Attack", "Release"
  ],
  pronunciation: [
    "Lyrics alignment", "Phoneme", "Syllable", "Stress", "Accent", "Diction", 
    "Language", "Lip sync", "Consonant clarity", "Vowel length"
  ],
  lyrics: [
    "Verse", "Chorus", "Bridge", "Intro", "Outro", "Hook", "Meter", "Prosody", 
    "Rhyme", "Alliteration", "Internal rhyme", "Emotional intensity"
  ],
  emotionMapping: [
    "Happy", "Sad", "Romantic", "Angry", "Fear", "Devotional", "Patriotic", 
    "Suspense", "Comedy", "Spiritual", "Energetic", "Peaceful", "Intensity graph", 
    "Emotion timeline"
  ],
  instrumentAnalysis: [
    "Instrument type", "Playing style", "Articulation", "Velocity", "Timing", 
    "Sustain", "Dynamics", "Humanization", "Expression", "Performance accuracy"
  ],
  audioSignal: [
    "Waveform", "Spectrum", "FFT", "Spectrogram", "Frequency", "Amplitude", 
    "Phase", "Harmonics", "Noise", "Signal-to-noise ratio", "Loudness", "RMS", 
    "LUFS", "Peak", "Crest factor", "Dynamic range"
  ],
  mixing: [
    "Volume", "Pan", "EQ", "Compression", "Limiter", "Gate", "Reverb", "Delay", 
    "Chorus", "Flanger", "Phaser", "Saturation", "Distortion", "Stereo width", 
    "Bussing", "Sidechain", "Automation"
  ],
  mastering: [
    "Loudness normalization", "Tonal balance", "Stereo image", "Final EQ", 
    "Multiband compression", "Clipping", "Limiting", "Dithering", "Export profiles"
  ],
  synchronization: [
    "Singer vs reference", "Singer vs instrumental", "Singer vs lyrics", 
    "Singer vs beat", "Singer vs shruti", "Singer vs raga", "Singer vs tala", 
    "Instrument vs conductor", "Orchestra synchronization", "Choir synchronization"
  ],
  aiAssistance: [
    "Pitch suggestions", "Breath suggestions", "Shruti correction", "Gamaka correction", 
    "Tala correction", "Emotion suggestions", "Pronunciation suggestions", 
    "Harmony suggestions", "Auto scoring", "Learning mode", "Practice mode"
  ],
  graphicalVisualizations: [
    "Piano roll", "Pitch graph", "Shruti graph", "Swara graph", "Gamaka curve", 
    "Vibrato graph", "Tempo graph", "Beat heatmap", "Rhythm wheel", "Tala cycle", 
    "Breath graph", "Emotion graph", "Loudness graph", "Frequency spectrum", 
    "Spectrogram", "Waveform", "Formant graph", "Vocal range graph", "Chord map", 
    "Harmony wheel", "Circular raga map", "Radar charts", "Spider charts", 
    "Sankey diagrams", "Heatmaps", "Timeline overlays", "Real-time deviation graph", 
    "AI confidence graph", "Multi-track synchronization graph"
  ],
  performanceScoring: [
    "Pitch accuracy", "Rhythm accuracy", "Timing accuracy", "Shruti accuracy", 
    "Swara accuracy", "Gamaka accuracy", "Pronunciation score", "Emotion score", 
    "Breath efficiency", "Consistency", "Musicality", "Stage readiness", 
    "Studio readiness", "Overall performance score"
  ],
  collaboration: [
    "Director annotations", "Composer annotations", "Vocal coach feedback", 
    "Sound engineer notes", "Version comparison", "Track locking", 
    "Approval workflow", "Comments", "Live collaboration", "Cloud synchronization"
  ],
  exportIntegration: [
    "MIDI", "MusicXML", "WAV", "FLAC", "MP3", "AIFF", "Stems", "Karaoke tracks", 
    "DAW integration", "Plugin support", "Video synchronization", "Film cue export"
  ]
};
