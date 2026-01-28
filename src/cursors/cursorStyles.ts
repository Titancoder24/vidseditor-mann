// ============================================================================
// 50+ Cursor Styles - SVG-based cursor library
// Each cursor is 2-5KB, total library under 200KB
// ============================================================================

import { CursorStyle } from '../types';

// ============================================================================
// CLASSIC PROFESSIONAL (10 cursors)
// ============================================================================

const classicArrowSmall: CursorStyle = {
  id: 'classic-arrow-small',
  name: 'Classic Arrow (Small)',
  category: 'classic',
  size: 16,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
    <path d="M0 0L0 14L4 10L7 16L9 15L6 9L12 9Z" fill="#000000" stroke="#ffffff" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const classicArrowMedium: CursorStyle = {
  id: 'classic-arrow-medium',
  name: 'Classic Arrow (Medium)',
  category: 'classic',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#000000" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const classicArrowLarge: CursorStyle = {
  id: 'classic-arrow-large',
  name: 'Classic Arrow (Large)',
  category: 'classic',
  size: 32,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <path d="M0 0L0 28L8 20L14 32L18 30L12 18L24 18Z" fill="#000000" stroke="#ffffff" stroke-width="2"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const handPointerFlat: CursorStyle = {
  id: 'hand-pointer-flat',
  name: 'Hand Pointer (Flat)',
  category: 'classic',
  size: 24,
  hotspot: { x: 7, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M7 0V9H4C3 9 2 10 2 11V18C2 20.5 4 23 7 23H13C16 23 18 20.5 18 18V8C18 7 17 6 16 6H14V4C14 3 13 2 12 2H10V0H7Z" fill="#000000" stroke="#ffffff" stroke-width="1"/>
    <rect x="7" y="0" width="3" height="12" fill="#ffd9b3"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 150, scale: 0.9 },
};

const handPointer3D: CursorStyle = {
  id: 'hand-pointer-3d',
  name: 'Hand Pointer (3D)',
  category: 'classic',
  size: 28,
  hotspot: { x: 8, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <linearGradient id="skin3d" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#ffe4c4"/>
        <stop offset="100%" style="stop-color:#ddb892"/>
      </linearGradient>
    </defs>
    <path d="M8 0V10H5C3.5 10 2.5 11 2.5 12.5V20C2.5 23 5 26 8 26H15C18 26 20.5 23 20.5 20V9C20.5 7.5 19.5 6.5 18 6.5H16V4.5C16 3 15 2 13.5 2H11.5V0H8Z" fill="url(#skin3d)" stroke="#8b7355" stroke-width="1"/>
    <path d="M11.5 2V10M16 6.5V10" stroke="#c4a77d" stroke-width="0.5"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 150, scale: 0.9 },
};

const handPointerOutlined: CursorStyle = {
  id: 'hand-pointer-outlined',
  name: 'Hand Pointer (Outlined)',
  category: 'classic',
  size: 24,
  hotspot: { x: 7, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M7 0V9H4C3 9 2 10 2 11V18C2 20.5 4 23 7 23H13C16 23 18 20.5 18 18V8C18 7 17 6 16 6H14V4C14 3 13 2 12 2H10V0H7Z" fill="none" stroke="#000000" stroke-width="2"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 150, scale: 0.9 },
};

const textCursor: CursorStyle = {
  id: 'text-cursor',
  name: 'Text Cursor (I-Beam)',
  category: 'classic',
  size: 20,
  hotspot: { x: 10, y: 10 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
    <path d="M6 2H14M10 2V18M6 18H14" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 100, color: '#0066ff' },
};

const crosshairPrecision: CursorStyle = {
  id: 'crosshair-precision',
  name: 'Crosshair (Precision)',
  category: 'classic',
  size: 24,
  hotspot: { x: 12, y: 12 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="8" fill="none" stroke="#000000" stroke-width="1.5"/>
    <line x1="12" y1="0" x2="12" y2="8" stroke="#000000" stroke-width="1.5"/>
    <line x1="12" y1="16" x2="12" y2="24" stroke="#000000" stroke-width="1.5"/>
    <line x1="0" y1="12" x2="8" y2="12" stroke="#000000" stroke-width="1.5"/>
    <line x1="16" y1="12" x2="24" y2="12" stroke="#000000" stroke-width="1.5"/>
    <circle cx="12" cy="12" r="2" fill="#ff0000"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#ff0000' },
};

const resizeHorizontal: CursorStyle = {
  id: 'resize-horizontal',
  name: 'Resize (Horizontal)',
  category: 'classic',
  size: 24,
  hotspot: { x: 12, y: 12 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M4 12L8 8V11H16V8L20 12L16 16V13H8V16L4 12Z" fill="#000000" stroke="#ffffff" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'none', duration: 0 },
};

const resizeVertical: CursorStyle = {
  id: 'resize-vertical',
  name: 'Resize (Vertical)',
  category: 'classic',
  size: 24,
  hotspot: { x: 12, y: 12 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M12 4L8 8H11V16H8L12 20L16 16H13V8H16L12 4Z" fill="#000000" stroke="#ffffff" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'none', duration: 0 },
};

// ============================================================================
// MODERN & COLORFUL (15 cursors)
// ============================================================================

const gradientBluePurple: CursorStyle = {
  id: 'gradient-blue-purple',
  name: 'Gradient (Blue-Purple)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="bluePurple" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#4da6ff"/>
        <stop offset="100%" style="stop-color:#9b59b6"/>
      </linearGradient>
    </defs>
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="url(#bluePurple)" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.3 },
  glowColor: '#7c3aed',
};

const gradientPinkOrange: CursorStyle = {
  id: 'gradient-pink-orange',
  name: 'Gradient (Pink-Orange)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="pinkOrange" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#ff6b9d"/>
        <stop offset="100%" style="stop-color:#ff9f43"/>
      </linearGradient>
    </defs>
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="url(#pinkOrange)" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.3 },
  glowColor: '#ff6b9d',
};

const gradientGreenTeal: CursorStyle = {
  id: 'gradient-green-teal',
  name: 'Gradient (Green-Teal)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="greenTeal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#00d9a5"/>
        <stop offset="100%" style="stop-color:#00b4d8"/>
      </linearGradient>
    </defs>
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="url(#greenTeal)" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.3 },
  glowColor: '#00d9a5',
};

const neonGlowCyan: CursorStyle = {
  id: 'neon-glow-cyan',
  name: 'Neon Glow (Cyan)',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="neonCyan" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
        <feFlood flood-color="#00ffff" flood-opacity="0.8"/>
        <feComposite in2="blur" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#00ffff" stroke="#ffffff" stroke-width="1" filter="url(#neonCyan)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#00ffff' },
  glowColor: '#00ffff',
};

const neonGlowMagenta: CursorStyle = {
  id: 'neon-glow-magenta',
  name: 'Neon Glow (Magenta)',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="neonMagenta" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
        <feFlood flood-color="#ff00ff" flood-opacity="0.8"/>
        <feComposite in2="blur" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#ff00ff" stroke="#ffffff" stroke-width="1" filter="url(#neonMagenta)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#ff00ff' },
  glowColor: '#ff00ff',
};

const neonGlowGreen: CursorStyle = {
  id: 'neon-glow-green',
  name: 'Neon Glow (Green)',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="neonGreen" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
        <feFlood flood-color="#00ff00" flood-opacity="0.8"/>
        <feComposite in2="blur" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#00ff00" stroke="#000000" stroke-width="1" filter="url(#neonGreen)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#00ff00' },
  glowColor: '#00ff00',
};

const flatBlue: CursorStyle = {
  id: 'flat-blue',
  name: 'Flat Design (Blue)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#3498db"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 150, scale: 1.15 },
};

const flatRed: CursorStyle = {
  id: 'flat-red',
  name: 'Flat Design (Red)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#e74c3c"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 150, scale: 1.15 },
};

const flatGreen: CursorStyle = {
  id: 'flat-green',
  name: 'Flat Design (Green)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#27ae60"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 150, scale: 1.15 },
};

const flatPurple: CursorStyle = {
  id: 'flat-purple',
  name: 'Flat Design (Purple)',
  category: 'modern',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#9b59b6"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 150, scale: 1.15 },
};

const materialShadow: CursorStyle = {
  id: 'material-shadow',
  name: 'Material Design (Shadow)',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="materialShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.3"/>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#ffffff" stroke="#333333" stroke-width="1" filter="url(#materialShadow)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 250, color: '#2196F3' },
};

const materialDark: CursorStyle = {
  id: 'material-dark',
  name: 'Material Design (Dark)',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="materialDark" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="1" dy="1" stdDeviation="1" flood-color="#000000" flood-opacity="0.5"/>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#1e1e1e" stroke="#ffffff" stroke-width="1" filter="url(#materialDark)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 250, color: '#BB86FC' },
};

const glassmorphism: CursorStyle = {
  id: 'glassmorphism',
  name: 'Glassmorphism',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:rgba(255,255,255,0.7)"/>
        <stop offset="100%" style="stop-color:rgba(255,255,255,0.3)"/>
      </linearGradient>
      <filter id="glassBlur">
        <feGaussianBlur in="SourceGraphic" stdDeviation="1"/>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="url(#glassGrad)" stroke="rgba(255,255,255,0.8)" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const neumorphism: CursorStyle = {
  id: 'neumorphism',
  name: 'Neumorphism',
  category: 'modern',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <defs>
      <filter id="neumorph" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="-2" dy="-2" stdDeviation="2" flood-color="#ffffff" flood-opacity="0.8"/>
        <feDropShadow dx="2" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.15"/>
      </filter>
    </defs>
    <path d="M2 2L2 23L8 17L12.5 26L15.5 24.5L11 15.5L20 15.5Z" fill="#e0e0e0" stroke="none" filter="url(#neumorph)"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 150, scale: 0.95 },
};

// ============================================================================
// ANIMATED (12 cursors)
// ============================================================================

const pulsingCircle: CursorStyle = {
  id: 'pulsing-circle',
  name: 'Pulsing Circle',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="6" fill="#4da6ff" opacity="0.8">
      <animate attributeName="r" values="6;10;6" dur="1s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1s" repeatCount="indefinite"/>
    </circle>
    <circle cx="16" cy="16" r="3" fill="#ffffff"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 400, color: '#4da6ff' },
};

const trailingCursor: CursorStyle = {
  id: 'trailing-cursor',
  name: 'Trailing Cursor',
  category: 'animated',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#ff6b6b" stroke="#ffffff" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.3 },
  trailEffect: { enabled: true, length: 8, opacity: 0.5, color: '#ff6b6b' },
};

const sparklesCursor: CursorStyle = {
  id: 'sparkles-cursor',
  name: 'Sparkles Cursor',
  category: 'animated',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M0 0L0 21L6 15L10.5 24L13.5 22.5L9 13.5L18 13.5Z" fill="#ffd700" stroke="#ffffff" stroke-width="1"/>
    <circle cx="18" cy="4" r="2" fill="#ffffff">
      <animate attributeName="opacity" values="1;0;1" dur="0.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="20" cy="10" r="1.5" fill="#ffffff">
      <animate attributeName="opacity" values="0;1;0" dur="0.7s" repeatCount="indefinite"/>
    </circle>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 200, color: '#ffd700' },
};

const rippleCursor: CursorStyle = {
  id: 'ripple-cursor',
  name: 'Ripple Cursor',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="4" fill="#2196F3"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="#2196F3" stroke-width="2" opacity="0.6">
      <animate attributeName="r" values="4;12" dur="1s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.6;0" dur="1s" repeatCount="indefinite"/>
    </circle>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 500, color: '#2196F3' },
};

const heartbeatCursor: CursorStyle = {
  id: 'heartbeat-cursor',
  name: 'Heartbeat Cursor',
  category: 'animated',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M14 24C14 24 4 17 4 10C4 6 7 4 10 4C12 4 14 6 14 6C14 6 16 4 18 4C21 4 24 6 24 10C24 17 14 24 14 24Z" fill="#e74c3c">
      <animate attributeName="transform" type="scale" values="1;1.1;1" dur="0.8s" repeatCount="indefinite" additive="sum"/>
    </path>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.3 },
};

const rotatingCursor: CursorStyle = {
  id: 'rotating-cursor',
  name: 'Rotating Cursor',
  category: 'animated',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <circle cx="14" cy="14" r="10" fill="none" stroke="#9b59b6" stroke-width="2" stroke-dasharray="20 40">
      <animateTransform attributeName="transform" type="rotate" from="0 14 14" to="360 14 14" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="14" cy="14" r="4" fill="#9b59b6"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#9b59b6' },
};

const waveformCursor: CursorStyle = {
  id: 'waveform-cursor',
  name: 'Waveform Cursor',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <rect x="6" y="12" width="3" height="8" fill="#00d9a5">
      <animate attributeName="height" values="8;16;8" dur="0.5s" repeatCount="indefinite"/>
      <animate attributeName="y" values="12;8;12" dur="0.5s" repeatCount="indefinite"/>
    </rect>
    <rect x="11" y="10" width="3" height="12" fill="#00d9a5">
      <animate attributeName="height" values="12;20;12" dur="0.6s" repeatCount="indefinite"/>
      <animate attributeName="y" values="10;6;10" dur="0.6s" repeatCount="indefinite"/>
    </rect>
    <rect x="16" y="8" width="3" height="16" fill="#00d9a5">
      <animate attributeName="height" values="16;8;16" dur="0.4s" repeatCount="indefinite"/>
      <animate attributeName="y" values="8;12;8" dur="0.4s" repeatCount="indefinite"/>
    </rect>
    <rect x="21" y="10" width="3" height="12" fill="#00d9a5">
      <animate attributeName="height" values="12;18;12" dur="0.55s" repeatCount="indefinite"/>
      <animate attributeName="y" values="10;7;10" dur="0.55s" repeatCount="indefinite"/>
    </rect>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const loadingDots: CursorStyle = {
  id: 'loading-dots',
  name: 'Loading Dots',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="8" cy="16" r="3" fill="#4da6ff">
      <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" begin="0s"/>
    </circle>
    <circle cx="16" cy="16" r="3" fill="#4da6ff">
      <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" begin="0.2s"/>
    </circle>
    <circle cx="24" cy="16" r="3" fill="#4da6ff">
      <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" begin="0.4s"/>
    </circle>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 150, color: '#4da6ff' },
};

const orbitCursor: CursorStyle = {
  id: 'orbit-cursor',
  name: 'Orbit Cursor',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="4" fill="#ff6b6b"/>
    <circle cx="16" cy="16" r="10" fill="none" stroke="#ffcc99" stroke-width="1" stroke-dasharray="2 4"/>
    <circle cx="16" cy="6" r="2" fill="#ffcc99">
      <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="2s" repeatCount="indefinite"/>
    </circle>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#ff6b6b' },
};

const morphingCursor: CursorStyle = {
  id: 'morphing-cursor',
  name: 'Morphing Cursor',
  category: 'animated',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path fill="#6c5ce7">
      <animate attributeName="d"
        values="M14 4L24 14L14 24L4 14Z;M14 2L26 14L14 26L2 14Z;M14 4L24 14L14 24L4 14Z"
        dur="1.5s" repeatCount="indefinite"/>
    </path>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const radarCursor: CursorStyle = {
  id: 'radar-cursor',
  name: 'Radar Cursor',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="12" fill="none" stroke="#00ff88" stroke-width="1" opacity="0.3"/>
    <circle cx="16" cy="16" r="8" fill="none" stroke="#00ff88" stroke-width="1" opacity="0.5"/>
    <circle cx="16" cy="16" r="4" fill="none" stroke="#00ff88" stroke-width="1" opacity="0.7"/>
    <circle cx="16" cy="16" r="2" fill="#00ff88"/>
    <line x1="16" y1="16" x2="16" y2="4" stroke="#00ff88" stroke-width="2">
      <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="2s" repeatCount="indefinite"/>
    </line>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 400, color: '#00ff88' },
};

const dnaHelix: CursorStyle = {
  id: 'dna-helix',
  name: 'DNA Helix',
  category: 'animated',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <ellipse cx="16" cy="8" rx="8" ry="3" fill="none" stroke="#4da6ff" stroke-width="2">
      <animate attributeName="ry" values="3;1;3" dur="1s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="16" cy="16" rx="8" ry="3" fill="none" stroke="#ff6b9d" stroke-width="2">
      <animate attributeName="ry" values="1;3;1" dur="1s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="16" cy="24" rx="8" ry="3" fill="none" stroke="#4da6ff" stroke-width="2">
      <animate attributeName="ry" values="3;1;3" dur="1s" repeatCount="indefinite"/>
    </ellipse>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

// ============================================================================
// BRANDED STYLES (8 cursors)
// ============================================================================

const macOSStyle: CursorStyle = {
  id: 'macos-style',
  name: 'macOS Style',
  category: 'branded',
  size: 22,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22">
    <path d="M0 0L0 18L5 13L8.5 21L11 20L7.5 12L14 12Z" fill="#000000" stroke="#ffffff" stroke-width="1.2"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 100, scale: 0.92 },
};

const macOSHand: CursorStyle = {
  id: 'macos-hand',
  name: 'macOS Hand',
  category: 'branded',
  size: 24,
  hotspot: { x: 8, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M8 1V8H6C4.5 8 3 9.5 3 11V17C3 19.5 5 22 8 22H14C17 22 19 19.5 19 17V9C19 7.5 17.5 6 16 6H14V4C14 2.5 12.5 1 11 1H8Z" fill="#ffffff" stroke="#000000" stroke-width="1.2"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 100, scale: 0.95 },
};

const windowsMetro: CursorStyle = {
  id: 'windows-metro',
  name: 'Windows Metro',
  category: 'branded',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M1 1L1 19L6 14L10 22L13 21L9 13L17 13Z" fill="#ffffff" stroke="#000000" stroke-width="2"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 150, scale: 1.1 },
};

const windowsFluent: CursorStyle = {
  id: 'windows-fluent',
  name: 'Windows Fluent',
  category: 'branded',
  size: 26,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26">
    <defs>
      <linearGradient id="fluentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#0078d4"/>
        <stop offset="100%" style="stop-color:#004080"/>
      </linearGradient>
    </defs>
    <path d="M1 1L1 21L7 15L11.5 24L14.5 22.5L10 13.5L19 13.5Z" fill="url(#fluentGrad)" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 200, color: '#0078d4' },
};

const gamingCrosshair: CursorStyle = {
  id: 'gaming-crosshair',
  name: 'Gaming Crosshair',
  category: 'branded',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="10" fill="none" stroke="#ff0000" stroke-width="2"/>
    <line x1="16" y1="2" x2="16" y2="10" stroke="#ff0000" stroke-width="2"/>
    <line x1="16" y1="22" x2="16" y2="30" stroke="#ff0000" stroke-width="2"/>
    <line x1="2" y1="16" x2="10" y2="16" stroke="#ff0000" stroke-width="2"/>
    <line x1="22" y1="16" x2="30" y2="16" stroke="#ff0000" stroke-width="2"/>
    <circle cx="16" cy="16" r="2" fill="#ff0000"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 100, color: '#ff0000' },
};

const gamingReticle: CursorStyle = {
  id: 'gaming-reticle',
  name: 'Gaming Reticle',
  category: 'branded',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <path d="M16 4L18 10L16 8L14 10Z" fill="#00ff00"/>
    <path d="M16 28L18 22L16 24L14 22Z" fill="#00ff00"/>
    <path d="M4 16L10 18L8 16L10 14Z" fill="#00ff00"/>
    <path d="M28 16L22 18L24 16L22 14Z" fill="#00ff00"/>
    <circle cx="16" cy="16" r="2" fill="#00ff00"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 100, color: '#00ff00' },
};

const scandinavianMinimal: CursorStyle = {
  id: 'scandinavian-minimal',
  name: 'Scandinavian Minimal',
  category: 'branded',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M1 1L1 20L6 15L9 22L11 21L8 14L16 14Z" fill="none" stroke="#333333" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.1 },
};

const japaneseMinimal: CursorStyle = {
  id: 'japanese-minimal',
  name: 'Japanese Minimal',
  category: 'branded',
  size: 24,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <path d="M2 2L2 18L6.5 13.5L9.5 21L12 20L9 12.5L16 12.5Z" fill="#1a1a1a"/>
    <circle cx="4" cy="4" r="2" fill="#cc0000"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#cc0000' },
};

// ============================================================================
// SPECIAL PURPOSE (10+ cursors)
// ============================================================================

const tutorialLarge: CursorStyle = {
  id: 'tutorial-large',
  name: 'Tutorial (4x Large)',
  category: 'special',
  size: 64,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
    <path d="M0 0L0 56L16 40L28 64L36 60L24 36L48 36Z" fill="#ff6b6b" stroke="#ffffff" stroke-width="3"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 400, color: '#ff6b6b' },
};

const tutorialHighlight: CursorStyle = {
  id: 'tutorial-highlight',
  name: 'Tutorial Highlight',
  category: 'special',
  size: 48,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <defs>
      <filter id="tutorialGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
        <feFlood flood-color="#ffcc00" flood-opacity="0.8"/>
        <feComposite in2="blur" operator="in"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <path d="M0 0L0 42L12 30L21 48L27 45L18 27L36 27Z" fill="#ffcc00" stroke="#000000" stroke-width="2" filter="url(#tutorialGlow)"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 500, color: '#ffcc00' },
  glowColor: '#ffcc00',
};

const highContrastWhite: CursorStyle = {
  id: 'high-contrast-white',
  name: 'High Contrast (White)',
  category: 'special',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M1 1L1 24L8 17L13 27L17 25L12 15L22 15Z" fill="#ffffff" stroke="#000000" stroke-width="3"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 150, color: '#ffffff' },
};

const highContrastBlack: CursorStyle = {
  id: 'high-contrast-black',
  name: 'High Contrast (Black)',
  category: 'special',
  size: 28,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M1 1L1 24L8 17L13 27L17 25L12 15L22 15Z" fill="#000000" stroke="#ffffff" stroke-width="3"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 150, color: '#000000' },
};

const invisibleCursor: CursorStyle = {
  id: 'invisible-cursor',
  name: 'Invisible Cursor',
  category: 'special',
  size: 1,
  hotspot: { x: 0, y: 0 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" viewBox="0 0 1 1"></svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#4da6ff' },
};

const heartCursor: CursorStyle = {
  id: 'heart-cursor',
  name: 'Heart Cursor',
  category: 'special',
  size: 28,
  hotspot: { x: 14, y: 6 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M14 26C14 26 2 18 2 10C2 5 6 2 10 2C12.5 2 14 4 14 4C14 4 15.5 2 18 2C22 2 26 5 26 10C26 18 14 26 14 26Z" fill="#e74c3c" stroke="#ffffff" stroke-width="1.5"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 300, scale: 1.3 },
};

const starCursor: CursorStyle = {
  id: 'star-cursor',
  name: 'Star Cursor',
  category: 'special',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M14 2L17 10L26 10L19 16L22 25L14 19L6 25L9 16L2 10L11 10Z" fill="#ffd700" stroke="#ffffff" stroke-width="1"/>
  </svg>`,
  clickAnimation: { type: 'flash', duration: 200, color: '#ffd700' },
};

const diamondCursor: CursorStyle = {
  id: 'diamond-cursor',
  name: 'Diamond Cursor',
  category: 'special',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <path d="M14 2L26 14L14 26L2 14Z" fill="#00d9ff" stroke="#ffffff" stroke-width="1.5"/>
    <path d="M14 6L22 14L14 22L6 14Z" fill="#66e5ff"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

const arrowCircle: CursorStyle = {
  id: 'arrow-circle',
  name: 'Arrow Circle',
  category: 'special',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="14" fill="#4da6ff" stroke="#ffffff" stroke-width="2"/>
    <path d="M10 16L22 16M22 16L17 11M22 16L17 21" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  clickAnimation: { type: 'shrink', duration: 150, scale: 0.9 },
};

const targetCursor: CursorStyle = {
  id: 'target-cursor',
  name: 'Target Cursor',
  category: 'special',
  size: 32,
  hotspot: { x: 16, y: 16 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="14" fill="none" stroke="#e74c3c" stroke-width="2"/>
    <circle cx="16" cy="16" r="10" fill="none" stroke="#e74c3c" stroke-width="2"/>
    <circle cx="16" cy="16" r="6" fill="none" stroke="#e74c3c" stroke-width="2"/>
    <circle cx="16" cy="16" r="2" fill="#e74c3c"/>
  </svg>`,
  clickAnimation: { type: 'ripple', duration: 300, color: '#e74c3c' },
};

const plusCursor: CursorStyle = {
  id: 'plus-cursor',
  name: 'Plus Cursor',
  category: 'special',
  size: 28,
  hotspot: { x: 14, y: 14 },
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">
    <rect x="12" y="2" width="4" height="24" fill="#27ae60" rx="2"/>
    <rect x="2" y="12" width="24" height="4" fill="#27ae60" rx="2"/>
  </svg>`,
  clickAnimation: { type: 'pulse', duration: 200, scale: 1.2 },
};

// ============================================================================
// EXPORT ALL 50+ CURSORS
// ============================================================================

export const cursorStyles: CursorStyle[] = [
  // Classic Professional (10)
  classicArrowSmall,
  classicArrowMedium,
  classicArrowLarge,
  handPointerFlat,
  handPointer3D,
  handPointerOutlined,
  textCursor,
  crosshairPrecision,
  resizeHorizontal,
  resizeVertical,

  // Modern & Colorful (15)
  gradientBluePurple,
  gradientPinkOrange,
  gradientGreenTeal,
  neonGlowCyan,
  neonGlowMagenta,
  neonGlowGreen,
  flatBlue,
  flatRed,
  flatGreen,
  flatPurple,
  materialShadow,
  materialDark,
  glassmorphism,
  neumorphism,

  // Animated (12)
  pulsingCircle,
  trailingCursor,
  sparklesCursor,
  rippleCursor,
  heartbeatCursor,
  rotatingCursor,
  waveformCursor,
  loadingDots,
  orbitCursor,
  morphingCursor,
  radarCursor,
  dnaHelix,

  // Branded Styles (8)
  macOSStyle,
  macOSHand,
  windowsMetro,
  windowsFluent,
  gamingCrosshair,
  gamingReticle,
  scandinavianMinimal,
  japaneseMinimal,

  // Special Purpose (11)
  tutorialLarge,
  tutorialHighlight,
  highContrastWhite,
  highContrastBlack,
  invisibleCursor,
  heartCursor,
  starCursor,
  diamondCursor,
  arrowCircle,
  targetCursor,
  plusCursor,
];

// Lookup by ID
export const cursorById = new Map(cursorStyles.map(c => [c.id, c]));

// Group by category
export const cursorsByCategory = {
  classic: cursorStyles.filter(c => c.category === 'classic'),
  modern: cursorStyles.filter(c => c.category === 'modern'),
  animated: cursorStyles.filter(c => c.category === 'animated'),
  branded: cursorStyles.filter(c => c.category === 'branded'),
  special: cursorStyles.filter(c => c.category === 'special'),
};

// Category display names
export const cursorCategoryNames: Record<string, string> = {
  classic: 'Classic Professional',
  modern: 'Modern & Colorful',
  animated: 'Animated',
  branded: 'Branded Styles',
  special: 'Special Purpose',
};

// Default cursor
export const defaultCursor = gradientBluePurple;
