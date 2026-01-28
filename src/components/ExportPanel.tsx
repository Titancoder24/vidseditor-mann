// ============================================================================
// Export Panel Component
// Shows export progress and allows video export configuration
// ============================================================================

import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { RecordingTimeline } from '../types';

interface Props {
  timeline: RecordingTimeline;
  onExport: (settings: ExportSettings) => void;
  onClose: () => void;
}

interface ExportSettings {
  resolution: '720p' | '1080p' | '4k';
  frameRate: 30 | 60;
  quality: 'medium' | 'high' | 'ultra';
}

export const ExportPanel: React.FC<Props> = ({ timeline, onExport, onClose }) => {
  const { isExporting, exportProgress, exportStatus } = useAppStore();
  const [settings, setSettings] = useState<ExportSettings>({
    resolution: '1080p',
    frameRate: 60,
    quality: 'high',
  });

  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const estimateFileSize = (): string => {
    const bitrateMap = {
      medium: 4,
      high: 8,
      ultra: 16,
    };
    const bitrate = bitrateMap[settings.quality]; // Mbps
    const seconds = timeline.duration / 1000;
    const sizeMB = (bitrate * seconds) / 8;
    return sizeMB < 1000 ? `~${Math.round(sizeMB)} MB` : `~${(sizeMB / 1000).toFixed(1)} GB`;
  };

  const estimateExportTime = (): string => {
    // Rough estimate: 2x real-time for CPU rendering
    const seconds = (timeline.duration / 1000) * 2;
    if (seconds < 60) return `~${Math.round(seconds)} seconds`;
    return `~${Math.round(seconds / 60)} minutes`;
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
        onClick={!isExporting ? onClose : undefined}
      />

      {/* Modal */}
      <div
        style={{
          position: 'relative',
          width: '500px',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid #e5e5e7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '20px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              {isExporting ? 'Exporting Video' : 'Export Recording'}
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: '14px',
                color: '#86868b',
              }}
            >
              Duration: {formatDuration(timeline.duration)} • {timeline.annotations.length} annotations
            </p>
          </div>
          {!isExporting && (
            <button
              onClick={onClose}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#f5f5f7',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                color: '#86868b',
              }}
            >
              ×
            </button>
          )}
        </div>

        {isExporting ? (
          /* Export Progress View */
          <div style={{ padding: '32px 24px', textAlign: 'center' }}>
            {/* Progress Circle */}
            <div
              style={{
                width: '120px',
                height: '120px',
                margin: '0 auto 24px',
                position: 'relative',
              }}
            >
              <svg width="120" height="120" style={{ transform: 'rotate(-90deg)' }}>
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#e5e5e7"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#007aff"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 * (1 - exportProgress / 100)}`}
                  style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  fontWeight: 600,
                  color: '#1d1d1f',
                }}
              >
                {Math.round(exportProgress)}%
              </div>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: '15px',
                color: '#636366',
              }}
            >
              {exportStatus || 'Rendering frames...'}
            </p>

            <p
              style={{
                margin: '8px 0 0',
                fontSize: '13px',
                color: '#86868b',
              }}
            >
              Please don't close this window
            </p>
          </div>
        ) : (
          /* Export Settings View */
          <div style={{ padding: '24px' }}>
            {/* Resolution */}
            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#1d1d1f',
                }}
              >
                Resolution
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {(['720p', '1080p', '4k'] as const).map((res) => (
                  <button
                    key={res}
                    onClick={() => setSettings({ ...settings, resolution: res })}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '8px',
                      border: `2px solid ${settings.resolution === res ? '#007aff' : '#e5e5e7'}`,
                      backgroundColor: settings.resolution === res ? '#f0f7ff' : '#ffffff',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: settings.resolution === res ? '#007aff' : '#1d1d1f',
                    }}
                  >
                    {res.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Rate */}
            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#1d1d1f',
                }}
              >
                Frame Rate
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {([30, 60] as const).map((fps) => (
                  <button
                    key={fps}
                    onClick={() => setSettings({ ...settings, frameRate: fps })}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '8px',
                      border: `2px solid ${settings.frameRate === fps ? '#007aff' : '#e5e5e7'}`,
                      backgroundColor: settings.frameRate === fps ? '#f0f7ff' : '#ffffff',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: settings.frameRate === fps ? '#007aff' : '#1d1d1f',
                    }}
                  >
                    {fps} FPS
                  </button>
                ))}
              </div>
            </div>

            {/* Quality */}
            <div style={{ marginBottom: '24px' }}>
              <label
                style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#1d1d1f',
                }}
              >
                Quality
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {(['medium', 'high', 'ultra'] as const).map((q) => (
                  <button
                    key={q}
                    onClick={() => setSettings({ ...settings, quality: q })}
                    style={{
                      flex: 1,
                      padding: '12px',
                      borderRadius: '8px',
                      border: `2px solid ${settings.quality === q ? '#007aff' : '#e5e5e7'}`,
                      backgroundColor: settings.quality === q ? '#f0f7ff' : '#ffffff',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: settings.quality === q ? '#007aff' : '#1d1d1f',
                      textTransform: 'capitalize',
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimates */}
            <div
              style={{
                padding: '16px',
                backgroundColor: '#f5f5f7',
                borderRadius: '10px',
                marginBottom: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}
              >
                <span style={{ fontSize: '13px', color: '#86868b' }}>Estimated file size</span>
                <span style={{ fontSize: '13px', fontWeight: 500, color: '#1d1d1f' }}>
                  {estimateFileSize()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '13px', color: '#86868b' }}>Estimated time</span>
                <span style={{ fontSize: '13px', fontWeight: 500, color: '#1d1d1f' }}>
                  {estimateExportTime()}
                </span>
              </div>
            </div>

            {/* Export Button */}
            <button
              onClick={() => onExport(settings)}
              style={{
                width: '100%',
                padding: '14px',
                backgroundColor: '#007aff',
                border: 'none',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#ffffff',
                cursor: 'pointer',
              }}
            >
              Start Export
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
