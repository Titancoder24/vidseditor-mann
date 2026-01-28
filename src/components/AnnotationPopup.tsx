// ============================================================================
// Annotation Popup Component
// Appears when user clicks during recording to add explanatory text
// ============================================================================

import React, { useRef, useEffect, useState } from 'react';
import { useAppStore } from '../store/appStore';
import { recorder } from '../engine/recorder';

interface Props {
  onSave: (text: string, typingPattern: number[]) => void;
  onCancel: () => void;
}

export const AnnotationPopup: React.FC<Props> = ({ onSave, onCancel }) => {
  const { annotationPosition, currentAnnotationText, setAnnotationText, selectedPresetId } = useAppStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [typingPattern, setTypingPattern] = useState<number[]>([]);
  const [lastKeyTime, setLastKeyTime] = useState<number>(0);
  const [charCount, setCharCount] = useState(0);
  const maxChars = 500;

  useEffect(() => {
    // Auto-focus textarea when popup appears
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    if (text.length <= maxChars) {
      setAnnotationText(text);
      setCharCount(text.length);

      // Track typing pattern for natural typewriter effect
      const now = performance.now();
      if (lastKeyTime > 0) {
        setTypingPattern((prev) => [...prev, now - lastKeyTime]);
      }
      setLastKeyTime(now);
    }
  };

  const handleSave = () => {
    if (currentAnnotationText.trim()) {
      onSave(currentAnnotationText.trim(), typingPattern);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl/Cmd + Enter to save
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
    // Escape to cancel
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  if (!annotationPosition) return null;

  // Calculate popup position (avoid going off-screen)
  const popupWidth = 400;
  const popupHeight = 280;
  let left = annotationPosition.x + 30;
  let top = annotationPosition.y + 30;

  if (left + popupWidth > window.innerWidth - 20) {
    left = annotationPosition.x - popupWidth - 30;
  }
  if (top + popupHeight > window.innerHeight - 20) {
    top = window.innerHeight - popupHeight - 20;
  }
  if (left < 20) left = 20;
  if (top < 20) top = 20;

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        pointerEvents: 'none',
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
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          pointerEvents: 'auto',
        }}
        onClick={onCancel}
      />

      {/* Popup */}
      <div
        style={{
          position: 'absolute',
          left,
          top,
          width: popupWidth,
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          overflow: 'hidden',
          pointerEvents: 'auto',
          animation: 'popupSlideIn 0.2s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            backgroundColor: '#f5f5f7',
            borderBottom: '1px solid #e5e5e7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: '15px',
                fontWeight: 600,
                color: '#1d1d1f',
              }}
            >
              Add Annotation
            </h3>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: '12px',
                color: '#86868b',
              }}
            >
              Explain this feature to your viewers
            </p>
          </div>
          <div
            style={{
              padding: '4px 10px',
              backgroundColor: '#e8e8ed',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 500,
              color: '#636366',
            }}
          >
            {selectedPresetId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '16px 20px' }}>
          <textarea
            ref={textareaRef}
            value={currentAnnotationText}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe what this feature does..."
            style={{
              width: '100%',
              height: '100px',
              padding: '12px',
              border: '1px solid #d2d2d7',
              borderRadius: '8px',
              fontSize: '14px',
              lineHeight: '1.5',
              resize: 'none',
              outline: 'none',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007aff';
              e.target.style.boxShadow = '0 0 0 3px rgba(0, 122, 255, 0.15)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#d2d2d7';
              e.target.style.boxShadow = 'none';
            }}
          />

          {/* Character counter */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '8px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                color: '#86868b',
              }}
            >
              {charCount > 0 && 'Tip: Press Ctrl+Enter to save'}
            </span>
            <span
              style={{
                fontSize: '12px',
                color: charCount > maxChars * 0.9 ? '#ff3b30' : '#86868b',
              }}
            >
              {charCount} / {maxChars}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '12px 20px',
            borderTop: '1px solid #e5e5e7',
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
          }}
        >
          <button
            onClick={onCancel}
            style={{
              padding: '8px 16px',
              backgroundColor: '#f5f5f7',
              border: '1px solid #d2d2d7',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#1d1d1f',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#e8e8ed')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#f5f5f7')}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!currentAnnotationText.trim()}
            style={{
              padding: '8px 20px',
              backgroundColor: currentAnnotationText.trim() ? '#007aff' : '#d2d2d7',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#ffffff',
              cursor: currentAnnotationText.trim() ? 'pointer' : 'not-allowed',
              transition: 'background-color 0.2s, transform 0.1s',
            }}
            onMouseOver={(e) => {
              if (currentAnnotationText.trim()) {
                e.currentTarget.style.backgroundColor = '#0066d6';
              }
            }}
            onMouseOut={(e) => {
              if (currentAnnotationText.trim()) {
                e.currentTarget.style.backgroundColor = '#007aff';
              }
            }}
            onMouseDown={(e) => {
              if (currentAnnotationText.trim()) {
                e.currentTarget.style.transform = 'scale(0.98)';
              }
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Save & Continue
          </button>
        </div>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes popupSlideIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};
