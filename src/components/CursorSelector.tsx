// ============================================================================
// Cursor Style Selector Component
// Grid display of 50+ cursor styles organized by category
// ============================================================================

import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { cursorStyles, cursorsByCategory, cursorCategoryNames, cursorById } from '../cursors/cursorStyles';
import { CursorCategory } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CursorSelector: React.FC<Props> = ({ isOpen, onClose }) => {
  const { selectedCursorId, setSelectedCursor } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<CursorCategory>('modern');

  if (!isOpen) return null;

  const categories: CursorCategory[] = ['classic', 'modern', 'animated', 'branded', 'special'];
  const currentCursors = cursorsByCategory[activeCategory];

  const handleSelect = (cursorId: string) => {
    setSelectedCursor(cursorId);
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
          width: '700px',
          maxHeight: '80vh',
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
              Choose Cursor Style
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: '14px',
                color: '#86868b',
              }}
            >
              {cursorStyles.length} styles available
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
              {cursorCategoryNames[category]}
              <span
                style={{
                  marginLeft: '6px',
                  opacity: 0.7,
                }}
              >
                ({cursorsByCategory[category].length})
              </span>
            </button>
          ))}
        </div>

        {/* Cursor Grid */}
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
              gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
              gap: '12px',
            }}
          >
            {currentCursors.map((cursor) => (
              <div
                key={cursor.id}
                onClick={() => handleSelect(cursor.id)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: `2px solid ${selectedCursorId === cursor.id ? '#007aff' : '#e5e5e7'}`,
                  backgroundColor: selectedCursorId === cursor.id ? '#f0f7ff' : '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
                onMouseOver={(e) => {
                  if (selectedCursorId !== cursor.id) {
                    e.currentTarget.style.borderColor = '#c5c5c7';
                    e.currentTarget.style.backgroundColor = '#fafafa';
                  }
                }}
                onMouseOut={(e) => {
                  if (selectedCursorId !== cursor.id) {
                    e.currentTarget.style.borderColor = '#e5e5e7';
                    e.currentTarget.style.backgroundColor = '#ffffff';
                  }
                }}
              >
                {/* Cursor Preview */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#f5f5f7',
                    borderRadius: '8px',
                  }}
                  dangerouslySetInnerHTML={{ __html: cursor.svg }}
                />

                {/* Cursor Name */}
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    color: '#1d1d1f',
                    textAlign: 'center',
                    lineHeight: '1.2',
                  }}
                >
                  {cursor.name}
                </span>

                {/* Selected Indicator */}
                {selectedCursorId === cursor.id && (
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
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
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '16px 24px',
            borderTop: '1px solid #e5e5e7',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: '13px',
              color: '#86868b',
            }}
          >
            Selected: <strong style={{ color: '#1d1d1f' }}>{cursorById.get(selectedCursorId)?.name}</strong>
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
      </div>
    </div>
  );
};
