// ============================================================================
// Application State Store (Zustand)
// Lightweight state management for the recording app
// ============================================================================

import { create } from 'zustand';
import { RecordingTimeline, Annotation } from '../types';

interface AppState {
  // Recording state
  isRecording: boolean;
  isPreviewing: boolean;
  isExporting: boolean;
  recordingDuration: number;

  // Selected options
  selectedPresetId: string;
  selectedCursorId: string;

  // Current recording
  currentTimeline: RecordingTimeline | null;

  // UI state
  showAnnotationPopup: boolean;
  annotationPosition: { x: number; y: number } | null;
  currentAnnotationText: string;
  pendingClickEvent: {
    position: { x: number; y: number };
    elementSelector: string;
    timestamp: number;
  } | null;

  // Export progress
  exportProgress: number;
  exportStatus: string;

  // Zoom state for live preview
  isZooming: boolean;
  zoomProgress: number;
  zoomPosition: { x: number; y: number } | null;

  // Actions
  setRecording: (isRecording: boolean) => void;
  setPreviewing: (isPreviewing: boolean) => void;
  setExporting: (isExporting: boolean) => void;
  setRecordingDuration: (duration: number) => void;

  setSelectedPreset: (presetId: string) => void;
  setSelectedCursor: (cursorId: string) => void;

  setCurrentTimeline: (timeline: RecordingTimeline | null) => void;

  showAnnotation: (position: { x: number; y: number }, elementSelector: string, timestamp: number) => void;
  hideAnnotation: () => void;
  setAnnotationText: (text: string) => void;

  setExportProgress: (progress: number) => void;
  setExportStatus: (status: string) => void;

  setZoomState: (isZooming: boolean, progress: number, position: { x: number; y: number } | null) => void;

  reset: () => void;
}

const initialState = {
  isRecording: false,
  isPreviewing: false,
  isExporting: false,
  recordingDuration: 0,

  selectedPresetId: 'smooth-glide',
  selectedCursorId: 'gradient-blue-purple',

  currentTimeline: null,

  showAnnotationPopup: false,
  annotationPosition: null,
  currentAnnotationText: '',
  pendingClickEvent: null,

  exportProgress: 0,
  exportStatus: '',

  isZooming: false,
  zoomProgress: 0,
  zoomPosition: null,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setRecording: (isRecording) => set({ isRecording }),

  setPreviewing: (isPreviewing) => set({ isPreviewing }),

  setExporting: (isExporting) => set({ isExporting }),

  setRecordingDuration: (recordingDuration) => set({ recordingDuration }),

  setSelectedPreset: (selectedPresetId) => set({ selectedPresetId }),

  setSelectedCursor: (selectedCursorId) => set({ selectedCursorId }),

  setCurrentTimeline: (currentTimeline) => set({ currentTimeline }),

  showAnnotation: (position, elementSelector, timestamp) =>
    set({
      showAnnotationPopup: true,
      annotationPosition: position,
      currentAnnotationText: '',
      pendingClickEvent: { position, elementSelector, timestamp },
    }),

  hideAnnotation: () =>
    set({
      showAnnotationPopup: false,
      annotationPosition: null,
      currentAnnotationText: '',
      pendingClickEvent: null,
    }),

  setAnnotationText: (currentAnnotationText) => set({ currentAnnotationText }),

  setExportProgress: (exportProgress) => set({ exportProgress }),

  setExportStatus: (exportStatus) => set({ exportStatus }),

  setZoomState: (isZooming, zoomProgress, zoomPosition) =>
    set({ isZooming, zoomProgress, zoomPosition }),

  reset: () => set(initialState),
}));
