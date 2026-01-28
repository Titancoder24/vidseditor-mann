// ============================================================================
// Motion Preset Selector Component
// Dropdown/Modal for selecting one of 35 motion presets
// ============================================================================

import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { motionPresets, presetsByCategory, categoryNames, presetById } from '../presets/motionPresets';
import { MotionPresetCategory, MotionPreset } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PresetSelector: React.FC<Props> = ({ isOpen, onClose }) => {
  const { selectedPresetId, setSelectedPreset } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<MotionPresetCategory>('professional');
  const [hoveredPreset, setHoveredPreset] = useState<string | null>(null);

  if (!isOpen) return null;

  const categories: MotionPresetCategory[] = [
    'professional',
    'modern',
    'creative',
    'subtle',
    'energetic',
    'specialized',
  ];
  const currentPresets = presetsByCategory[activeCategory];

  const handleSelect = (presetId: string) => {
    setSelectedPreset(presetId);
  };

  const renderPresetPreview = (preset: MotionPreset) => {
    // Simple visual preview of the preset parameters
    const { params } = preset;
    const speedIndicator = params.zoomDuration <= 400 ? '⚡' : params.zoomDuration >= 800 ? '🐢' : '→';
    const intensityIndicator = params.spotlightIntensity >= 0.7 ? '🔆' : params.spotlightIntensity >= 0.4 ? '💡' : '○';

    return (
      <div
        style={{
          display: 'flex',
          gap: '6px',
          fontSize: '12px',
        }}
      >
        <span title={`Zoom: ${params.zoomScale}x`}>🔍 {params.zoomScale}x</span>
        <span title={`Speed: ${params.zoomDuration}ms`}>{speedIndicator}</span>
        <span title={`Spotlight: ${Math.round(params.spotlightIntensity * 100)}%`}>{intensityIndicator}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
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
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        style={{
          position: 'relative',
          width: '900px',
          maxHeight: '85vh',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.25)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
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
              Choose Motion Style
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: '14px',
                color: '#86868b',
              }}
            >
              {motionPresets.length} cinematic presets for professional demos
            </p>
          </div>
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
        </div>

        {/* Category Tabs */}
        <div
          style={{
            padding: '12px 24px',
            borderBottom: '1px solid #e5e5e7',
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: 'none',
                backgroundColor: activeCategory === category ? '#007aff' : '#f5f5f7',
                color: activeCategory === category ? '#ffffff' : '#1d1d1f',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s',
              }}
            >
              {categoryNames[category]}
              <span
                style={{
                  marginLeft: '6px',
                  opacity: 0.7,
                }}
              >
                ({presetsByCategory[category].length})
              </span>
            </button>
          ))}
        </div>

        {/* Preset Grid */}
        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {currentPresets.map((preset) => (
              <div
                key={preset.id}
                onClick={() => handleSelect(preset.id)}
                onMouseEnter={() => setHoveredPreset(preset.id)}
                onMouseLeave={() => setHoveredPreset(null)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: `2px solid ${selectedPresetId === preset.id ? '#007aff' : '#e5e5e7'}`,
                  backgroundColor: selectedPresetId === preset.id ? '#f0f7ff' : '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  position: 'relative',
                }}
              >
                {/* Preview Animation Box */}
                <div
                  style={{
                    height: '80px',
                    backgroundColor: '#f5f5f7',
                    borderRadius: '8px',
                    marginBottom: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {/* Animated preview dot */}
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: '#007aff',
                      animation: hoveredPreset === preset.id
                        ? `zoomPulse ${preset.params.zoomDuration}ms ${preset.params.easingFunction === 'bounce' ? 'ease-out' : 'ease-in-out'} infinite`
                        : 'none',
                      transform: selectedPresetId === preset.id ? `scale(${preset.params.zoomScale * 0.7})` : 'scale(1)',
                      transition: 'transform 0.3s ease-out',
                    }}
                  />

                  {/* Spotlight overlay simulation */}
                  {preset.params.spotlightIntensity > 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(circle at center, transparent 30%, rgba(0,0,0,${preset.params.vignetteIntensity * 0.5}) 100%)`,
                        opacity: hoveredPreset === preset.id || selectedPresetId === preset.id ? 1 : 0,
                        transition: 'opacity 0.3s',
                      }}
                    />
                  )}
                </div>

                {/* Preset Name */}
                <h3
                  style={{
                    margin: '0 0 4px',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#1d1d1f',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  {preset.name}
                  {selectedPresetId === preset.id && (
                    <span
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: '#007aff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontSize: '10px',
                      }}
                    >
                      ✓
                    </span>
                  )}
                </h3>

                {/* Description */}
                <p
                  style={{
                    margin: '0 0 10px',
                    fontSize: '12px',
                    color: '#86868b',
                    lineHeight: '1.4',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {preset.description}
                </p>

                {/* Parameter Indicators */}
                {renderPresetPreview(preset)}
              </div>
            ))}
          </div>
        </div>

        {/* Footer with selected preset details */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid #e5e5e7',
            backgroundColor: '#f9f9fb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: '13px',
                color: '#86868b',
                marginBottom: '4px',
              }}
            >
              Selected preset:
            </div>
            <div
              style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              {presetById.get(selectedPresetId)?.name}
            </div>
          </div>

          {/* Parameter summary */}
          <div
            style={{
              display: 'flex',
              gap: '20px',
              fontSize: '12px',
              color: '#636366',
              marginRight: '20px',
            }}
          >
            <div>
              <span style={{ opacity: 0.7 }}>Zoom:</span>{' '}
              <strong>{presetById.get(selectedPresetId)?.params.zoomScale}x</strong>
            </div>
            <div>
              <span style={{ opacity: 0.7 }}>Speed:</span>{' '}
              <strong>{presetById.get(selectedPresetId)?.params.zoomDuration}ms</strong>
            </div>
            <div>
              <span style={{ opacity: 0.7 }}>Spring:</span>{' '}
              <strong>{presetById.get(selectedPresetId)?.params.springTension}/{presetById.get(selectedPresetId)?.params.springFriction}</strong>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              padding: '10px 24px',
              backgroundColor: '#007aff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            Done
          </button>
        </div>

        {/* Animation keyframes */}
        <style>{`
          @keyframes zoomPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.5); }
          }
        `}</style>
      </div>
    </div>
  );
};
