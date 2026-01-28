// ============================================================================
// Record Button Component
// The main record/stop button with countdown and status indicator
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';

interface Props {
  onStartRecording: () => void;
  onStopRecording: () => void;
}

export const RecordButton: React.FC<Props> = ({ onStartRecording, onStopRecording }) => {
  const { isRecording, recordingDuration } = useAppStore();
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isCountingDown && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((c) => c - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isCountingDown && countdown === 0) {
      setIsCountingDown(false);
      setCountdown(3);
      onStartRecording();
    }
  }, [isCountingDown, countdown, onStartRecording]);

  const handleClick = () => {
    if (isRecording) {
      onStopRecording();
    } else if (!isCountingDown) {
      setIsCountingDown(true);
    }
  };

  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Countdown overlay
  if (isCountingDown) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10000,
        }}
      >
        <div
          style={{
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '120px',
              fontWeight: 700,
              color: '#ffffff',
              animation: 'countdownPulse 1s ease-out',
              key: countdown,
            }}
          >
            {countdown}
          </div>
          <div
            style={{
              fontSize: '18px',
              color: '#ffffff',
              opacity: 0.7,
              marginTop: '20px',
            }}
          >
            Recording will start in {countdown} second{countdown !== 1 ? 's' : ''}...
          </div>
          <button
            onClick={() => {
              setIsCountingDown(false);
              setCountdown(3);
            }}
            style={{
              marginTop: '30px',
              padding: '10px 30px',
              backgroundColor: 'transparent',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
        </div>

        <style>{`
          @keyframes countdownPulse {
            0% { transform: scale(0.5); opacity: 0; }
            50% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      {/* Main Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          border: 'none',
          backgroundColor: isRecording ? '#ff3b30' : '#ff3b30',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: isHovered
            ? '0 8px 30px rgba(255, 59, 48, 0.5)'
            : '0 4px 15px rgba(255, 59, 48, 0.3)',
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'all 0.2s ease-out',
          position: 'relative',
        }}
      >
        {/* Inner shape - circle when ready, square when recording */}
        <div
          style={{
            width: isRecording ? '28px' : '50px',
            height: isRecording ? '28px' : '50px',
            backgroundColor: '#ffffff',
            borderRadius: isRecording ? '6px' : '50%',
            transition: 'all 0.2s ease-out',
          }}
        />

        {/* Recording pulse animation */}
        {isRecording && (
          <div
            style={{
              position: 'absolute',
              inset: '-4px',
              borderRadius: '50%',
              border: '3px solid #ff3b30',
              animation: 'recordingPulse 1.5s ease-out infinite',
            }}
          />
        )}
      </button>

      {/* Duration / Label */}
      <div
        style={{
          fontSize: '14px',
          fontWeight: 500,
          color: isRecording ? '#ff3b30' : '#86868b',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        {isRecording ? (
          <>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#ff3b30',
                animation: 'blink 1s ease-in-out infinite',
              }}
            />
            {formatDuration(recordingDuration)}
          </>
        ) : (
          'Click to Record'
        )}
      </div>

      <style>{`
        @keyframes recordingPulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.3); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};
