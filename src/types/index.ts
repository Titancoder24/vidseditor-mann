// ============================================================================
// SaaS Demo Recorder - Type Definitions
// ============================================================================

// Motion Preset Categories
export type MotionPresetCategory =
  | 'professional'
  | 'modern'
  | 'creative'
  | 'subtle'
  | 'energetic'
  | 'specialized';

// Motion Preset Definition (~200 bytes per preset)
export interface MotionPreset {
  id: string;
  name: string;
  description: string;
  category: MotionPresetCategory;
  params: {
    // Zoom parameters
    zoomScale: number;        // 1.0 - 2.0 (target zoom level)
    zoomDuration: number;     // ms (200-1000)

    // Spring physics
    springTension: number;    // 50-400
    springFriction: number;   // 10-50
    springMass: number;       // 0.5-2.0

    // Effects
    spotlightIntensity: number;   // 0-1
    spotlightRadius: number;      // px
    spotlightColor: string;       // hex color
    vignetteIntensity: number;    // 0-1
    blurAmount: number;           // px

    // Timing
    easingFunction: EasingType;

    // Special effects
    chromaticAberration: number;  // 0-1
    filmGrain: number;            // 0-1
    letterbox: boolean;
    colorTint: string | null;     // hex or null
    rotation: number;             // degrees
    motionBlur: number;           // 0-1
  };
}

export type EasingType =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'spring'
  | 'bounce'
  | 'elastic';

// Cursor Style Categories
export type CursorCategory =
  | 'classic'
  | 'modern'
  | 'animated'
  | 'branded'
  | 'special';

// Cursor Style Definition
export interface CursorStyle {
  id: string;
  name: string;
  category: CursorCategory;
  svg: string;              // SVG string
  size: number;             // px
  hotspot: { x: number; y: number };  // click point offset
  clickAnimation?: CursorClickAnimation;
  trailEffect?: CursorTrailEffect;
  glowColor?: string;
}

export interface CursorClickAnimation {
  type: 'pulse' | 'ripple' | 'shrink' | 'flash' | 'none';
  duration: number;
  color?: string;
  scale?: number;
}

export interface CursorTrailEffect {
  enabled: boolean;
  length: number;
  opacity: number;
  color?: string;
}

// Recording Event Types
export type RecordingEventType =
  | 'click'
  | 'hover'
  | 'scroll'
  | 'keypress'
  | 'drag'
  | 'select';

// Recording Event
export interface RecordingEvent {
  id: string;
  type: RecordingEventType;
  timestamp: number;         // ms from start
  position: { x: number; y: number };
  elementSelector: string;
  elementBounds?: DOMRect;
  metadata?: Record<string, unknown>;
}

// Cursor Position Sample (8 bytes optimized)
export interface CursorSample {
  x: number;      // 2 bytes (0-65535)
  y: number;      // 2 bytes (0-65535)
  t: number;      // 4 bytes (timestamp offset in ms)
}

// DOM Snapshot
export interface DOMSnapshot {
  id: string;
  timestamp: number;
  html: string;
  css: string;
  scrollPosition: { x: number; y: number };
  viewport: { width: number; height: number };
}

// Annotation
export interface Annotation {
  id: string;
  timestamp: number;         // when click happened
  text: string;
  position: { x: number; y: number };
  elementSelector: string;
  typingSpeed: number;       // wpm
  typingPattern: number[];   // ms between keystrokes
  zoomState: {
    scale: number;
    translation: { x: number; y: number };
  };
  motionPresetId: string;
  displayDuration: number;   // ms to show annotation
}

// Recording Timeline
export interface RecordingTimeline {
  id: string;
  startTime: number;
  endTime: number;
  duration: number;

  // Data streams
  cursorSamples: CursorSample[];
  events: RecordingEvent[];
  annotations: Annotation[];
  snapshots: DOMSnapshot[];

  // Settings used
  motionPresetId: string;
  cursorStyleId: string;

  // Metadata
  resolution: { width: number; height: number };
  frameRate: number;
}

// Export Settings
export interface ExportSettings {
  resolution: { width: number; height: number };
  frameRate: number;
  bitrate: number;
  codec: 'h264' | 'vp9' | 'av1';
  quality: 'low' | 'medium' | 'high' | 'ultra';
}

// Application State
export interface AppState {
  // Recording state
  isRecording: boolean;
  isPreviewing: boolean;
  isExporting: boolean;

  // Selected options
  selectedPresetId: string;
  selectedCursorId: string;

  // Current recording
  currentTimeline: RecordingTimeline | null;

  // UI state
  showAnnotationPopup: boolean;
  annotationPosition: { x: number; y: number } | null;
  currentAnnotationText: string;

  // Export progress
  exportProgress: number;
}

// Spring Physics State
export interface SpringState {
  position: number;
  velocity: number;
  target: number;
}

// Render Frame Context
export interface RenderFrameContext {
  timestamp: number;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  timeline: RecordingTimeline;
  preset: MotionPreset;
  cursor: CursorStyle;
  currentEvent: RecordingEvent | null;
  zoomProgress: number;
  annotationProgress: number;
}
