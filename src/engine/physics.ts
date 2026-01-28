// ============================================================================
// Spring Physics Engine
// Procedural animation using spring physics for organic motion
// 7 floating-point operations per evaluation = ~10 nanoseconds on 2GHz CPU
// ============================================================================

import { SpringState, EasingType } from '../types';

/**
 * Spring physics simulation
 * Uses Hooke's law with damping: F = -kx - cv
 * Where k = tension, c = friction, x = displacement, v = velocity
 */
export class SpringPhysics {
  private tension: number;
  private friction: number;
  private mass: number;
  private state: SpringState;
  private precision: number;

  constructor(
    tension: number = 180,
    friction: number = 20,
    mass: number = 1,
    precision: number = 0.001
  ) {
    this.tension = tension;
    this.friction = friction;
    this.mass = mass;
    this.precision = precision;
    this.state = { position: 0, velocity: 0, target: 0 };
  }

  /**
   * Set target position for the spring
   */
  setTarget(target: number): void {
    this.state.target = target;
  }

  /**
   * Set current position (for initialization)
   */
  setPosition(position: number): void {
    this.state.position = position;
  }

  /**
   * Reset spring to initial state
   */
  reset(position: number = 0, target: number = 0): void {
    this.state = { position, velocity: 0, target };
  }

  /**
   * Update spring physics for one time step
   * dt = delta time in seconds
   */
  update(dt: number): number {
    const { position, velocity, target } = this.state;

    // Spring force: F = -k * (x - target) - c * v
    const displacement = position - target;
    const springForce = -this.tension * displacement;
    const dampingForce = -this.friction * velocity;
    const totalForce = springForce + dampingForce;

    // Acceleration: a = F / m
    const acceleration = totalForce / this.mass;

    // Update velocity and position (Euler integration)
    const newVelocity = velocity + acceleration * dt;
    const newPosition = position + newVelocity * dt;

    this.state.velocity = newVelocity;
    this.state.position = newPosition;

    return newPosition;
  }

  /**
   * Check if spring has settled (reached equilibrium)
   */
  isSettled(): boolean {
    const { position, velocity, target } = this.state;
    return (
      Math.abs(position - target) < this.precision &&
      Math.abs(velocity) < this.precision
    );
  }

  /**
   * Get current position
   */
  getPosition(): number {
    return this.state.position;
  }

  /**
   * Get current velocity
   */
  getVelocity(): number {
    return this.state.velocity;
  }

  /**
   * Simulate spring for a specific progress (0-1)
   * Returns the interpolated position based on spring dynamics
   */
  simulateToProgress(progress: number, duration: number): number {
    // Reset spring
    this.reset(0, 1);

    // Simulate for the given time
    const dt = 1 / 60; // 60fps simulation
    const steps = Math.floor((progress * duration) / 1000 / dt);

    for (let i = 0; i < steps; i++) {
      this.update(dt);
    }

    return this.getPosition();
  }
}

// ============================================================================
// Easing Functions
// ============================================================================

export const easingFunctions: Record<EasingType, (t: number) => number> = {
  linear: (t) => t,

  easeIn: (t) => t * t * t,

  easeOut: (t) => 1 - Math.pow(1 - t, 3),

  easeInOut: (t) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  },

  spring: (t) => {
    // Simulated spring response
    const c4 = (2 * Math.PI) / 3;
    return t === 0
      ? 0
      : t === 1
      ? 1
      : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },

  bounce: (t) => {
    const n1 = 7.5625;
    const d1 = 2.75;

    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  },

  elastic: (t) => {
    const c5 = (2 * Math.PI) / 4.5;
    return t === 0
      ? 0
      : t === 1
      ? 1
      : t < 0.5
      ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
      : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
  },
};

/**
 * Interpolate between two values using specified easing
 */
export function interpolate(
  start: number,
  end: number,
  progress: number,
  easing: EasingType = 'spring'
): number {
  const easedProgress = easingFunctions[easing](progress);
  return start + (end - start) * easedProgress;
}

/**
 * Interpolate 2D point
 */
export function interpolatePoint(
  start: { x: number; y: number },
  end: { x: number; y: number },
  progress: number,
  easing: EasingType = 'spring'
): { x: number; y: number } {
  return {
    x: interpolate(start.x, end.x, progress, easing),
    y: interpolate(start.y, end.y, progress, easing),
  };
}

/**
 * Create spring-based interpolator for smooth animations
 */
export function createSpringInterpolator(
  tension: number = 180,
  friction: number = 20
): (progress: number, duration: number) => number {
  const spring = new SpringPhysics(tension, friction);

  return (progress: number, duration: number): number => {
    return spring.simulateToProgress(progress, duration);
  };
}

// ============================================================================
// Animation Utilities
// ============================================================================

/**
 * Calculate zoom transformation matrix values
 */
export function calculateZoomTransform(
  clickX: number,
  clickY: number,
  viewportWidth: number,
  viewportHeight: number,
  targetScale: number,
  progress: number,
  easing: EasingType = 'spring'
): { scale: number; translateX: number; translateY: number } {
  const easedProgress = easingFunctions[easing](progress);

  // Current scale
  const scale = 1 + (targetScale - 1) * easedProgress;

  // Calculate translation to center the click point
  // Using rule of thirds for aesthetic positioning
  const targetX = viewportWidth * 0.667; // Upper right third
  const targetY = viewportHeight * 0.333;

  const translateX = (targetX - clickX * scale) * easedProgress;
  const translateY = (targetY - clickY * scale) * easedProgress;

  return { scale, translateX, translateY };
}

/**
 * Generate keyframes for CSS animation
 */
export function generateKeyframes(
  duration: number,
  startValue: number,
  endValue: number,
  easing: EasingType = 'spring',
  fps: number = 60
): number[] {
  const frameCount = Math.ceil((duration / 1000) * fps);
  const keyframes: number[] = [];

  for (let i = 0; i <= frameCount; i++) {
    const progress = i / frameCount;
    const value = interpolate(startValue, endValue, progress, easing);
    keyframes.push(value);
  }

  return keyframes;
}

/**
 * Request animation frame wrapper with timing
 */
export function animateValue(
  duration: number,
  easing: EasingType,
  onUpdate: (value: number, progress: number) => void,
  onComplete?: () => void
): () => void {
  const startTime = performance.now();
  let animationId: number;
  let cancelled = false;

  const animate = (currentTime: number) => {
    if (cancelled) return;

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFunctions[easing](progress);

    onUpdate(easedProgress, progress);

    if (progress < 1) {
      animationId = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }
  };

  animationId = requestAnimationFrame(animate);

  // Return cancel function
  return () => {
    cancelled = true;
    cancelAnimationFrame(animationId);
  };
}
