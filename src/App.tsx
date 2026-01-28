// ============================================================================
// Main Application Component
// SaaS Demo Recorder - The Ultimate Lightweight Cinematic Recording Experience
// ============================================================================

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAppStore } from './store/appStore';
import { recorder } from './engine/recorder';
import { exporter } from './engine/exporter';
import { presetById, defaultPreset } from './presets/motionPresets';
import { cursorById, defaultCursor } from './cursors/cursorStyles';
import { RecordButton } from './components/RecordButton';
import { CursorSelector } from './components/CursorSelector';
import { PresetSelector } from './components/PresetSelector';
import { AnnotationPopup } from './components/AnnotationPopup';
import { ExportPanel } from './components/ExportPanel';
import { EffectsRenderer } from './engine/renderer';
import { animateValue } from './engine/physics';
import { RecordingEvent, RecordingTimeline } from './types';

function App() {
  const store = useAppStore();
  const {
    isRecording,
    isPreviewing,
    currentTimeline,
    selectedPresetId,
    selectedCursorId,
    showAnnotationPopup,
    pendingClickEvent,
    recordingDuration,
    setRecording,
    setCurrentTimeline,
    setRecordingDuration,
    showAnnotation,
    hideAnnotation,
    setZoomState,
    setExporting,
    setExportProgress,
    setExportStatus,
  } = store;

  // UI state
  const [showCursorSelector, setShowCursorSelector] = useState(false);
  const [showPresetSelector, setShowPresetSelector] = useState(false);
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [memoryUsage, setMemoryUsage] = useState<string>('0 KB');

  // Canvas ref for live preview
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<EffectsRenderer | null>(null);

  // Recording timer
  const recordingTimerRef = useRef<number | null>(null);

  // Get current preset and cursor
  const currentPreset = presetById.get(selectedPresetId) || defaultPreset;
  const currentCursor = cursorById.get(selectedCursorId) || defaultCursor;

  // Initialize renderer
  useEffect(() => {
    if (canvasRef.current && !rendererRef.current) {
      rendererRef.current = new EffectsRenderer(canvasRef.current);
    }
  }, []);

  // Handle recording events
  useEffect(() => {
    const handleRecordingEvent = (event: RecordingEvent) => {
      if (event.type === 'click') {
        // Show annotation popup for click events
        showAnnotation(event.position, event.elementSelector, event.timestamp);

        // Play zoom animation
        playZoomAnimation(event.position);
      }
    };

    recorder.onEvent(handleRecordingEvent);
  }, [showAnnotation]);

  // Update recording duration
  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingDuration(recorder.getCurrentTimestamp());
        setMemoryUsage(recorder.getMemoryUsage().description);
      }, 100);
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }

    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, [isRecording, setRecordingDuration]);

  // Play zoom animation
  const playZoomAnimation = useCallback(
    (position: { x: number; y: number }) => {
      const duration = currentPreset.params.zoomDuration;

      setZoomState(true, 0, position);

      animateValue(duration, currentPreset.params.easingFunction, (progress) => {
        setZoomState(true, progress, position);
      });
    },
    [currentPreset, setZoomState]
  );

  // Start recording
  const handleStartRecording = useCallback(() => {
    recorder.setMotionPreset(selectedPresetId);
    recorder.setCursorStyle(selectedCursorId);
    recorder.start();
    setRecording(true);
    setRecordingDuration(0);
  }, [selectedPresetId, selectedCursorId, setRecording, setRecordingDuration]);

  // Stop recording
  const handleStopRecording = useCallback(() => {
    const timeline = recorder.stop();
    setCurrentTimeline(timeline);
    setRecording(false);
  }, [setRecording, setCurrentTimeline]);

  // Save annotation
  const handleSaveAnnotation = useCallback(
    (text: string, typingPattern: number[]) => {
      if (pendingClickEvent) {
        recorder.addAnnotation(
          text,
          pendingClickEvent.position,
          pendingClickEvent.elementSelector,
          { scale: currentPreset.params.zoomScale, translation: { x: 0, y: 0 } },
          typingPattern
        );
      }
      hideAnnotation();

      // Play zoom out animation
      if (pendingClickEvent) {
        const duration = currentPreset.params.zoomDuration;
        animateValue(
          duration,
          currentPreset.params.easingFunction,
          (progress) => {
            setZoomState(true, 1 - progress, pendingClickEvent.position);
          },
          () => {
            setZoomState(false, 0, null);
          }
        );
      }
    },
    [pendingClickEvent, currentPreset, hideAnnotation, setZoomState]
  );

  // Cancel annotation
  const handleCancelAnnotation = useCallback(() => {
    hideAnnotation();
    setZoomState(false, 0, null);
  }, [hideAnnotation, setZoomState]);

  // Export video
  const handleExport = useCallback(
    async (settings: { resolution: string; frameRate: number; quality: string }) => {
      if (!currentTimeline) return;

      setExporting(true);
      setExportProgress(0);

      try {
        const resolutionMap: Record<string, { width: number; height: number }> = {
          '720p': { width: 1280, height: 720 },
          '1080p': { width: 1920, height: 1080 },
          '4k': { width: 3840, height: 2160 },
        };
        const bitrateMap: Record<string, number> = {
          medium: 4000,
          high: 8000,
          ultra: 16000,
        };

        const blob = await exporter.export(
          currentTimeline,
          currentPreset,
          currentCursor,
          {
            resolution: resolutionMap[settings.resolution],
            frameRate: settings.frameRate,
            bitrate: bitrateMap[settings.quality],
            onProgress: (progress, status) => {
              setExportProgress(progress);
              setExportStatus(status);
            },
          }
        );

        // Download the video
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `demo-recording-${Date.now()}.mp4`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Export failed:', error);
        setExportStatus('Export failed. Please try again.');
      } finally {
        setExporting(false);
      }
    },
    [currentTimeline, currentPreset, currentCursor, setExporting, setExportProgress, setExportStatus]
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f7',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Header */}
      <header
        style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e5e5e7',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #ff3b30, #ff9500)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            ●
          </div>
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: '18px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              SaaS Demo Recorder
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: '12px',
                color: '#86868b',
              }}
            >
              Cinematic recordings with 35 motion presets
            </p>
          </div>
        </div>

        {/* Memory Usage (during recording) */}
        {isRecording && (
          <div
            style={{
              padding: '8px 16px',
              backgroundColor: '#f5f5f7',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#86868b',
            }}
          >
            Memory: {memoryUsage}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main
        style={{
          padding: '40px 32px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Welcome Card (when not recording and no timeline) */}
        {!isRecording && !currentTimeline && (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              padding: '60px',
              textAlign: 'center',
              boxShadow: '0 2px 20px rgba(0, 0, 0, 0.06)',
              marginBottom: '32px',
            }}
          >
            <h2
              style={{
                margin: '0 0 12px',
                fontSize: '32px',
                fontWeight: 700,
                color: '#1d1d1f',
              }}
            >
              Create Professional Demo Videos
            </h2>
            <p
              style={{
                margin: '0 0 40px',
                fontSize: '18px',
                color: '#86868b',
                maxWidth: '600px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Record your screen with cinematic zoom effects, beautiful cursors, and real-time annotations.
              No video editing experience required.
            </p>

            {/* Record Button */}
            <RecordButton
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
            />
          </div>
        )}

        {/* Recording Controls */}
        {isRecording && (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              padding: '40px',
              textAlign: 'center',
              boxShadow: '0 2px 20px rgba(0, 0, 0, 0.06)',
              marginBottom: '32px',
            }}
          >
            <RecordButton
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
            />

            <p
              style={{
                margin: '24px 0 0',
                fontSize: '14px',
                color: '#86868b',
              }}
            >
              Click anywhere on your screen to create zoom annotations
            </p>
          </div>
        )}

        {/* Recording Complete Card */}
        {!isRecording && currentTimeline && (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              padding: '40px',
              boxShadow: '0 2px 20px rgba(0, 0, 0, 0.06)',
              marginBottom: '32px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: '#34c759',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '28px',
                }}
              >
                ✓
              </div>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 600, color: '#1d1d1f' }}>
                  Recording Complete
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: '#86868b' }}>
                  Duration: {Math.round(currentTimeline.duration / 1000)}s •{' '}
                  {currentTimeline.annotations.length} annotations •{' '}
                  {currentTimeline.events.length} interactions
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowExportPanel(true)}
                style={{
                  flex: 1,
                  padding: '14px 24px',
                  backgroundColor: '#007aff',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Export Video
              </button>
              <button
                onClick={() => setCurrentTimeline(null)}
                style={{
                  padding: '14px 24px',
                  backgroundColor: '#f5f5f7',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#1d1d1f',
                  cursor: 'pointer',
                }}
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {/* Settings Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Cursor Style Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
            }}
          >
            <h3
              style={{
                margin: '0 0 16px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              Cursor Style
            </h3>

            <button
              onClick={() => setShowCursorSelector(true)}
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#f5f5f7',
                border: '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                transition: 'border-color 0.2s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = '#007aff')}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = 'transparent')}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                dangerouslySetInnerHTML={{ __html: currentCursor.svg }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, color: '#1d1d1f' }}>
                  {currentCursor.name}
                </div>
                <div style={{ fontSize: '12px', color: '#86868b', marginTop: '2px' }}>
                  Click to change • 50+ styles available
                </div>
              </div>
            </button>
          </div>

          {/* Motion Preset Card */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.04)',
            }}
          >
            <h3
              style={{
                margin: '0 0 16px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              Motion Style
            </h3>

            <button
              onClick={() => setShowPresetSelector(true)}
              style={{
                width: '100%',
                padding: '16px',
                backgroundColor: '#f5f5f7',
                border: '2px solid transparent',
                borderRadius: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                transition: 'border-color 0.2s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = '#007aff')}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = 'transparent')}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#007aff',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontSize: '20px',
                  fontWeight: 600,
                }}
              >
                {currentPreset.params.zoomScale}x
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, color: '#1d1d1f' }}>
                  {currentPreset.name}
                </div>
                <div style={{ fontSize: '12px', color: '#86868b', marginTop: '2px' }}>
                  Click to change • 35 presets available
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Feature Highlights */}
        <div
          style={{
            marginTop: '40px',
            padding: '32px',
            backgroundColor: '#f9f9fb',
            borderRadius: '16px',
          }}
        >
          <h3
            style={{
              margin: '0 0 20px',
              fontSize: '16px',
              fontWeight: 600,
              color: '#1d1d1f',
            }}
          >
            Why This Tool is Different
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
            }}
          >
            {[
              { icon: '⚡', title: 'Ultra Lightweight', desc: 'Under 100MB RAM usage' },
              { icon: '🎬', title: '35 Motion Presets', desc: 'Professional zoom animations' },
              { icon: '🖱️', title: '50+ Cursor Styles', desc: 'Beautiful branded cursors' },
              { icon: '💾', title: 'Efficient Storage', desc: 'Record hours in MBs, not GBs' },
              { icon: '🔄', title: 'Real-time Preview', desc: 'See effects while recording' },
              { icon: '📤', title: 'Easy Export', desc: 'One-click video generation' },
            ].map((feature) => (
              <div key={feature.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span style={{ fontSize: '24px' }}>{feature.icon}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#1d1d1f' }}>
                    {feature.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#86868b', marginTop: '2px' }}>
                    {feature.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modals */}
      <CursorSelector isOpen={showCursorSelector} onClose={() => setShowCursorSelector(false)} />
      <PresetSelector isOpen={showPresetSelector} onClose={() => setShowPresetSelector(false)} />

      {showAnnotationPopup && (
        <AnnotationPopup onSave={handleSaveAnnotation} onCancel={handleCancelAnnotation} />
      )}

      {showExportPanel && currentTimeline && (
        <ExportPanel
          timeline={currentTimeline}
          onExport={handleExport}
          onClose={() => setShowExportPanel(false)}
        />
      )}

      {/* Hidden canvas for rendering */}
      <canvas
        ref={canvasRef}
        width={1920}
        height={1080}
        style={{ display: 'none' }}
      />
    </div>
  );
}

export default App;
