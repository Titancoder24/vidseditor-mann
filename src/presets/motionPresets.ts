// ============================================================================
// 35 Motion Presets - The Complete Collection
// Each preset is ~200 bytes of parameters that define cinematic motion
// ============================================================================

import { MotionPreset } from '../types';

// Default parameters for creating presets
const defaultParams = {
  zoomScale: 1.4,
  zoomDuration: 600,
  springTension: 180,
  springFriction: 20,
  springMass: 1,
  spotlightIntensity: 0.6,
  spotlightRadius: 250,
  spotlightColor: '#ffffff',
  vignetteIntensity: 0.3,
  blurAmount: 6,
  easingFunction: 'spring' as const,
  chromaticAberration: 0,
  filmGrain: 0,
  letterbox: false,
  colorTint: null,
  rotation: 0,
  motionBlur: 0,
};

// ============================================================================
// PROFESSIONAL & CORPORATE (7 presets)
// ============================================================================

const executiveZoom: MotionPreset = {
  id: 'executive-zoom',
  name: 'Executive Zoom',
  description: 'Slow, dignified zoom with minimal effects. Perfect for enterprise software demos.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 800,
    springTension: 120,
    springFriction: 25,
    spotlightIntensity: 0.3,
    vignetteIntensity: 0.2,
    blurAmount: 4,
  },
};

const smoothGlide: MotionPreset = {
  id: 'smooth-glide',
  name: 'Smooth Glide',
  description: 'Buttery smooth motion with medium-speed zoom. The default preset for 80% of use cases.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 600,
    springTension: 180,
    springFriction: 20,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.3,
    blurAmount: 6,
  },
};

const corporateFade: MotionPreset = {
  id: 'corporate-fade',
  name: 'Corporate Fade',
  description: 'Emphasizes fade transitions over zoom. Perfect for financial or legal software.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.3,
    zoomDuration: 700,
    springTension: 100,
    springFriction: 30,
    spotlightIntensity: 0.4,
    vignetteIntensity: 0.5,
    blurAmount: 8,
  },
};

const minimalistPan: MotionPreset = {
  id: 'minimalist-pan',
  name: 'Minimalist Pan',
  description: 'Almost no zoom, uses smart panning to frame elements. Very Apple-esque.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.15,
    zoomDuration: 650,
    springTension: 150,
    springFriction: 22,
    spotlightIntensity: 0.2,
    vignetteIntensity: 0.15,
    blurAmount: 3,
  },
};

const cleanSlate: MotionPreset = {
  id: 'clean-slate',
  name: 'Clean Slate',
  description: 'No effects during zoom—pure geometric transformation. Perfect for technical docs.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 400,
    springTension: 250,
    springFriction: 25,
    spotlightIntensity: 0,
    vignetteIntensity: 0,
    blurAmount: 0,
    easingFunction: 'easeOut',
  },
};

const boardroom: MotionPreset = {
  id: 'boardroom',
  name: 'Boardroom',
  description: 'Adds subtle letterbox effect during zooms. Creates cinematic 21:9 feel.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 700,
    springTension: 140,
    springFriction: 24,
    spotlightIntensity: 0.5,
    vignetteIntensity: 0.35,
    letterbox: true,
    blurAmount: 5,
  },
};

const annualReport: MotionPreset = {
  id: 'annual-report',
  name: 'Annual Report',
  description: 'Slow zoom with fade-to-white transitions. Feels like flipping glossy pages.',
  category: 'professional',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 1000,
    springTension: 80,
    springFriction: 28,
    spotlightIntensity: 0.4,
    spotlightColor: '#fffaf0',
    vignetteIntensity: 0.25,
    blurAmount: 5,
  },
};

// ============================================================================
// MODERN & TECH (8 presets)
// ============================================================================

const techReveal: MotionPreset = {
  id: 'tech-reveal',
  name: 'Tech Reveal',
  description: 'Fast zoom with high-intensity spotlight and blue tint. Futuristic scanning feel.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.5,
    zoomDuration: 450,
    springTension: 220,
    springFriction: 18,
    spotlightIntensity: 0.8,
    spotlightColor: '#4da6ff',
    vignetteIntensity: 0.4,
    blurAmount: 8,
    colorTint: '#001a33',
  },
};

const startupEnergy: MotionPreset = {
  id: 'startup-energy',
  name: 'Startup Energy',
  description: 'Quick, bouncy spring physics with overshoot. Energetic and youthful.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 500,
    springTension: 300,
    springFriction: 12,
    spotlightIntensity: 0.7,
    vignetteIntensity: 0.3,
    blurAmount: 6,
    easingFunction: 'bounce',
  },
};

const neonPulse: MotionPreset = {
  id: 'neon-pulse',
  name: 'Neon Pulse',
  description: 'Animated neon-style glow with cyan to magenta gradient. Very 2025 aesthetic.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 550,
    springTension: 200,
    springFriction: 18,
    spotlightIntensity: 0.9,
    spotlightColor: '#00ffff',
    vignetteIntensity: 0.45,
    blurAmount: 7,
    chromaticAberration: 0.3,
  },
};

const glitchTransition: MotionPreset = {
  id: 'glitch-transition',
  name: 'Glitch Transition',
  description: 'Brief digital glitch effect at start of zoom. Cyberpunk inspired.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 500,
    springTension: 250,
    springFriction: 16,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.35,
    blurAmount: 5,
    chromaticAberration: 0.6,
    colorTint: '#1a0033',
  },
};

const hologram: MotionPreset = {
  id: 'hologram',
  name: 'Hologram',
  description: 'Scan lines and blue color tint. Like viewing a holographic projection.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 600,
    springTension: 160,
    springFriction: 20,
    spotlightIntensity: 0.5,
    spotlightColor: '#66ccff',
    vignetteIntensity: 0.3,
    blurAmount: 4,
    colorTint: '#003366',
    filmGrain: 0.2,
  },
};

const gridOverlay: MotionPreset = {
  id: 'grid-overlay',
  name: 'Grid Overlay',
  description: 'Subtle grid pattern during zoom, like a heads-up display. High-tech feel.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 550,
    springTension: 190,
    springFriction: 19,
    spotlightIntensity: 0.55,
    spotlightColor: '#00ff88',
    vignetteIntensity: 0.25,
    blurAmount: 5,
    colorTint: '#001a0d',
  },
};

const particleBurst: MotionPreset = {
  id: 'particle-burst',
  name: 'Particle Burst',
  description: 'Particles scatter from click point then get sucked back in. Dynamic energy.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 600,
    springTension: 220,
    springFriction: 17,
    spotlightIntensity: 0.7,
    vignetteIntensity: 0.35,
    blurAmount: 6,
    motionBlur: 0.4,
  },
};

const chromatic: MotionPreset = {
  id: 'chromatic',
  name: 'Chromatic',
  description: 'Exaggerated RGB channel splitting during zoom. Cutting-edge aesthetic.',
  category: 'modern',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 500,
    springTension: 200,
    springFriction: 18,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.3,
    blurAmount: 5,
    chromaticAberration: 0.5,
  },
};

// ============================================================================
// CREATIVE & BOLD (8 presets)
// ============================================================================

const punchZoom: MotionPreset = {
  id: 'punch-zoom',
  name: 'Punch Zoom',
  description: 'Very fast zoom with elastic easing. Powerful and decisive.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.5,
    zoomDuration: 300,
    springTension: 350,
    springFriction: 14,
    spotlightIntensity: 0.8,
    vignetteIntensity: 0.4,
    blurAmount: 8,
    easingFunction: 'elastic',
  },
};

const dreamyBlur: MotionPreset = {
  id: 'dreamy-blur',
  name: 'Dreamy Blur',
  description: 'Heavy depth-of-field blur with extended transition. Artistic and painterly.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 800,
    springTension: 100,
    springFriction: 26,
    spotlightIntensity: 0.5,
    vignetteIntensity: 0.4,
    blurAmount: 15,
  },
};

const vintageFilm: MotionPreset = {
  id: 'vintage-film',
  name: 'Vintage Film',
  description: 'Film grain, sepia tone, and gentle vignette. Like 8mm home movies.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.3,
    zoomDuration: 700,
    springTension: 130,
    springFriction: 24,
    spotlightIntensity: 0.4,
    spotlightColor: '#fff8dc',
    vignetteIntensity: 0.5,
    blurAmount: 4,
    filmGrain: 0.6,
    colorTint: '#3d2b1f',
  },
};

const spotlightTheater: MotionPreset = {
  id: 'spotlight-theater',
  name: 'Spotlight Theater',
  description: 'Extreme vignette—everything except clicked element goes almost black.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 650,
    springTension: 160,
    springFriction: 22,
    spotlightIntensity: 1.0,
    spotlightRadius: 300,
    vignetteIntensity: 0.9,
    blurAmount: 10,
  },
};

const kenBurns: MotionPreset = {
  id: 'ken-burns',
  name: 'Ken Burns',
  description: 'Slow zoom with lateral panning. Documentary film feel.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.25,
    zoomDuration: 900,
    springTension: 80,
    springFriction: 30,
    spotlightIntensity: 0.3,
    vignetteIntensity: 0.25,
    blurAmount: 3,
    rotation: 1.5,
  },
};

const tiltShift: MotionPreset = {
  id: 'tilt-shift',
  name: 'Tilt Shift',
  description: 'Simulates tilt-shift photography. Makes interface look like a miniature diorama.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 600,
    springTension: 170,
    springFriction: 21,
    spotlightIntensity: 0.5,
    vignetteIntensity: 0.2,
    blurAmount: 12,
  },
};

const irisWipe: MotionPreset = {
  id: 'iris-wipe',
  name: 'Iris Wipe',
  description: 'Old-school cinematic circular iris transition. Surprisingly charming.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 600,
    springTension: 150,
    springFriction: 22,
    spotlightIntensity: 0.7,
    spotlightRadius: 350,
    vignetteIntensity: 0.8,
    blurAmount: 4,
  },
};

const doubleExposure: MotionPreset = {
  id: 'double-exposure',
  name: 'Double Exposure',
  description: 'Brief ghosting effect with offset overlay. Artistic and abstract.',
  category: 'creative',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 650,
    springTension: 140,
    springFriction: 23,
    spotlightIntensity: 0.5,
    vignetteIntensity: 0.35,
    blurAmount: 6,
    motionBlur: 0.6,
  },
};

// ============================================================================
// SUBTLE & UNDERSTATED (6 presets)
// ============================================================================

const gentleFocus: MotionPreset = {
  id: 'gentle-focus',
  name: 'Gentle Focus',
  description: 'Minimal zoom, soft spotlight, slow easing. For healthcare or wellness software.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.2,
    zoomDuration: 700,
    springTension: 100,
    springFriction: 28,
    spotlightIntensity: 0.35,
    vignetteIntensity: 0.2,
    blurAmount: 4,
  },
};

const whisperZoom: MotionPreset = {
  id: 'whisper-zoom',
  name: 'Whisper Zoom',
  description: 'Almost imperceptible zoom with no spotlight. Subtle background desaturation.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.1,
    zoomDuration: 650,
    springTension: 90,
    springFriction: 30,
    spotlightIntensity: 0,
    vignetteIntensity: 0.15,
    blurAmount: 2,
  },
};

const softVignette: MotionPreset = {
  id: 'soft-vignette',
  name: 'Soft Vignette',
  description: 'Focuses on vignetting rather than zoom. Creates intimacy without aggression.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.15,
    zoomDuration: 600,
    springTension: 120,
    springFriction: 26,
    spotlightIntensity: 0.25,
    vignetteIntensity: 0.55,
    blurAmount: 3,
  },
};

const paperFold: MotionPreset = {
  id: 'paper-fold',
  name: 'Paper Fold',
  description: 'Origami-like quality with clever cubic easing. Feels tactile and organic.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.25,
    zoomDuration: 650,
    springTension: 140,
    springFriction: 24,
    spotlightIntensity: 0.3,
    vignetteIntensity: 0.2,
    blurAmount: 3,
    easingFunction: 'easeInOut',
  },
};

const watercolor: MotionPreset = {
  id: 'watercolor',
  name: 'Watercolor',
  description: 'Slight blur and color bloom during zoom. Painterly and soft.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.25,
    zoomDuration: 700,
    springTension: 110,
    springFriction: 26,
    spotlightIntensity: 0.4,
    spotlightColor: '#fff5eb',
    vignetteIntensity: 0.25,
    blurAmount: 8,
  },
};

const museum: MotionPreset = {
  id: 'museum',
  name: 'Museum',
  description: 'Slow, reverent zoom with warm lighting. Like viewing art in a gallery.',
  category: 'subtle',
  params: {
    ...defaultParams,
    zoomScale: 1.3,
    zoomDuration: 900,
    springTension: 70,
    springFriction: 32,
    spotlightIntensity: 0.45,
    spotlightColor: '#fff8e7',
    vignetteIntensity: 0.3,
    blurAmount: 4,
    colorTint: '#2d1f0f',
  },
};

// ============================================================================
// ENERGETIC & DYNAMIC (6 presets)
// ============================================================================

const snapFocus: MotionPreset = {
  id: 'snap-focus',
  name: 'Snap Focus',
  description: 'Near-instant zoom with sharp linear easing. For fast-paced demos.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 250,
    springTension: 400,
    springFriction: 22,
    spotlightIntensity: 0.7,
    vignetteIntensity: 0.35,
    blurAmount: 6,
    easingFunction: 'linear',
  },
};

const rubberBand: MotionPreset = {
  id: 'rubber-band',
  name: 'Rubber Band',
  description: 'Exaggerated spring physics with major overshoot. Very playful.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.45,
    zoomDuration: 600,
    springTension: 350,
    springFriction: 10,
    spotlightIntensity: 0.65,
    vignetteIntensity: 0.3,
    blurAmount: 5,
  },
};

const shockwave: MotionPreset = {
  id: 'shockwave',
  name: 'Shockwave',
  description: 'Brief radial blur expanding from click point. Viscerally satisfying.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.5,
    zoomDuration: 400,
    springTension: 280,
    springFriction: 15,
    spotlightIntensity: 0.75,
    vignetteIntensity: 0.4,
    blurAmount: 10,
    motionBlur: 0.7,
  },
};

const spinZoom: MotionPreset = {
  id: 'spin-zoom',
  name: 'Spin Zoom',
  description: 'Adds 5-degree rotation during zoom. Extra visual interest without disorienting.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 500,
    springTension: 200,
    springFriction: 18,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.3,
    blurAmount: 5,
    rotation: 5,
  },
};

const bounceHouse: MotionPreset = {
  id: 'bounce-house',
  name: 'Bounce House',
  description: 'Multiple small bounces during zoom—like a ball bouncing to rest.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 650,
    springTension: 300,
    springFriction: 8,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.3,
    blurAmount: 5,
    easingFunction: 'bounce',
  },
};

const whoosh: MotionPreset = {
  id: 'whoosh',
  name: 'Whoosh',
  description: 'Fast zoom with motion blur streaks. Creates sense of speed like hyperspace.',
  category: 'energetic',
  params: {
    ...defaultParams,
    zoomScale: 1.5,
    zoomDuration: 350,
    springTension: 320,
    springFriction: 16,
    spotlightIntensity: 0.7,
    vignetteIntensity: 0.35,
    blurAmount: 8,
    motionBlur: 0.8,
  },
};

// ============================================================================
// SPECIALIZED (Demo-Specific) - Remaining presets to reach 35
// ============================================================================

const dashboardProfessional: MotionPreset = {
  id: 'dashboard-professional',
  name: 'Dashboard Professional',
  description: 'Optimized for dashboard interfaces. Keeps chart axes visible while zooming.',
  category: 'specialized',
  params: {
    ...defaultParams,
    zoomScale: 1.3,
    zoomDuration: 550,
    springTension: 160,
    springFriction: 22,
    spotlightIntensity: 0.4,
    vignetteIntensity: 0.2,
    blurAmount: 4,
  },
};

const formFocus: MotionPreset = {
  id: 'form-focus',
  name: 'Form Focus',
  description: 'Designed for form-filling demos. Keeps labels visible while zooming into inputs.',
  category: 'specialized',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 500,
    springTension: 180,
    springFriction: 20,
    spotlightIntensity: 0.5,
    spotlightRadius: 200,
    vignetteIntensity: 0.25,
    blurAmount: 5,
  },
};

const dataReveal: MotionPreset = {
  id: 'data-reveal',
  name: 'Data Reveal',
  description: 'For analytics platforms. Zoom with data loading animation feel.',
  category: 'specialized',
  params: {
    ...defaultParams,
    zoomScale: 1.4,
    zoomDuration: 600,
    springTension: 170,
    springFriction: 19,
    spotlightIntensity: 0.55,
    spotlightColor: '#4da6ff',
    vignetteIntensity: 0.3,
    blurAmount: 5,
  },
};

const mobileAppSim: MotionPreset = {
  id: 'mobile-app-sim',
  name: 'Mobile App Sim',
  description: 'Adds phone frame around zoomed area. Perfect for responsive design demos.',
  category: 'specialized',
  params: {
    ...defaultParams,
    zoomScale: 1.6,
    zoomDuration: 550,
    springTension: 190,
    springFriction: 19,
    spotlightIntensity: 0.6,
    vignetteIntensity: 0.4,
    blurAmount: 6,
  },
};

const splitScreenCompare: MotionPreset = {
  id: 'split-screen-compare',
  name: 'Split Screen Compare',
  description: 'Before/after split-screen effect during zoom. Great for comparisons.',
  category: 'specialized',
  params: {
    ...defaultParams,
    zoomScale: 1.35,
    zoomDuration: 600,
    springTension: 160,
    springFriction: 21,
    spotlightIntensity: 0.5,
    vignetteIntensity: 0.3,
    blurAmount: 5,
  },
};

// ============================================================================
// EXPORT ALL 35 PRESETS
// ============================================================================

export const motionPresets: MotionPreset[] = [
  // Professional & Corporate (7)
  executiveZoom,
  smoothGlide,
  corporateFade,
  minimalistPan,
  cleanSlate,
  boardroom,
  annualReport,

  // Modern & Tech (8)
  techReveal,
  startupEnergy,
  neonPulse,
  glitchTransition,
  hologram,
  gridOverlay,
  particleBurst,
  chromatic,

  // Creative & Bold (8)
  punchZoom,
  dreamyBlur,
  vintageFilm,
  spotlightTheater,
  kenBurns,
  tiltShift,
  irisWipe,
  doubleExposure,

  // Subtle & Understated (6)
  gentleFocus,
  whisperZoom,
  softVignette,
  paperFold,
  watercolor,
  museum,

  // Energetic & Dynamic (6)
  snapFocus,
  rubberBand,
  shockwave,
  spinZoom,
  bounceHouse,
  whoosh,

  // Specialized (5)
  dashboardProfessional,
  formFocus,
  dataReveal,
  mobileAppSim,
  splitScreenCompare,
];

// Lookup by ID
export const presetById = new Map(motionPresets.map(p => [p.id, p]));

// Group by category
export const presetsByCategory = {
  professional: motionPresets.filter(p => p.category === 'professional'),
  modern: motionPresets.filter(p => p.category === 'modern'),
  creative: motionPresets.filter(p => p.category === 'creative'),
  subtle: motionPresets.filter(p => p.category === 'subtle'),
  energetic: motionPresets.filter(p => p.category === 'energetic'),
  specialized: motionPresets.filter(p => p.category === 'specialized'),
};

// Category display names
export const categoryNames: Record<string, string> = {
  professional: 'Professional & Corporate',
  modern: 'Modern & Tech',
  creative: 'Creative & Bold',
  subtle: 'Subtle & Understated',
  energetic: 'Energetic & Dynamic',
  specialized: 'Specialized (Demo-Specific)',
};

// Default preset
export const defaultPreset = smoothGlide;
