// ============================================================================
// Rendering Engine
// Procedural rendering of zoom effects, spotlight, vignette, blur
// Uses Canvas API for hardware-optimized CPU rendering
// Memory efficient: One frame buffer (8MB) at a time
// ============================================================================

import { MotionPreset, CursorStyle, Annotation, RecordingTimeline } from '../types';
import { easingFunctions, interpolate } from './physics';

/**
 * Procedural effects renderer
 * All effects are computed mathematically, never stored
 */
export class EffectsRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;
  private offscreenCanvas: HTMLCanvasElement;
  private offscreenCtx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { willReadFrequently: false })!;
    this.width = canvas.width;
    this.height = canvas.height;

    // Create offscreen canvas for double buffering
    this.offscreenCanvas = document.createElement('canvas');
    this.offscreenCanvas.width = this.width;
    this.offscreenCanvas.height = this.height;
    this.offscreenCtx = this.offscreenCanvas.getContext('2d')!;
  }

  /**
   * Resize canvas
   */
  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.offscreenCanvas.width = width;
    this.offscreenCanvas.height = height;
  }

  /**
   * Clear the canvas
   */
  clear(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.offscreenCtx.clearRect(0, 0, this.width, this.height);
  }

  /**
   * Draw a frame with all effects applied
   */
  drawFrame(
    sourceImage: CanvasImageSource,
    clickPosition: { x: number; y: number },
    progress: number,
    preset: MotionPreset,
    isZoomingIn: boolean = true
  ): void {
    const ctx = this.offscreenCtx;
    const params = preset.params;

    // Calculate eased progress
    const easedProgress = easingFunctions[params.easingFunction](progress);
    const effectiveProgress = isZoomingIn ? easedProgress : 1 - easedProgress;

    // Calculate zoom transformation
    const scale = interpolate(1, params.zoomScale, effectiveProgress, 'linear');

    // Calculate translation to center on click point
    const targetX = this.width * 0.6; // Rule of thirds positioning
    const targetY = this.height * 0.35;
    const translateX = interpolate(0, (targetX - clickPosition.x) * (scale - 1), effectiveProgress, 'linear');
    const translateY = interpolate(0, (targetY - clickPosition.y) * (scale - 1), effectiveProgress, 'linear');

    // Clear and save state
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.save();

    // Apply rotation if specified
    if (params.rotation !== 0) {
      const rotation = interpolate(0, params.rotation * (Math.PI / 180), effectiveProgress, 'linear');
      ctx.translate(this.width / 2, this.height / 2);
      ctx.rotate(rotation);
      ctx.translate(-this.width / 2, -this.height / 2);
    }

    // Apply zoom transformation
    ctx.translate(translateX + this.width / 2, translateY + this.height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-this.width / 2, -this.height / 2);

    // Draw source image
    ctx.drawImage(sourceImage, 0, 0, this.width, this.height);

    ctx.restore();

    // Apply blur effect (simulated with multiple draws)
    if (params.blurAmount > 0 && effectiveProgress > 0) {
      this.applyBlurEffect(ctx, params.blurAmount * effectiveProgress);
    }

    // Apply vignette
    if (params.vignetteIntensity > 0) {
      this.applyVignette(ctx, params.vignetteIntensity * effectiveProgress);
    }

    // Apply spotlight
    if (params.spotlightIntensity > 0) {
      this.applySpotlight(
        ctx,
        clickPosition.x + translateX,
        clickPosition.y + translateY,
        params.spotlightRadius * scale,
        params.spotlightIntensity * effectiveProgress,
        params.spotlightColor
      );
    }

    // Apply letterbox if enabled
    if (params.letterbox) {
      this.applyLetterbox(ctx, effectiveProgress);
    }

    // Apply color tint
    if (params.colorTint) {
      this.applyColorTint(ctx, params.colorTint, effectiveProgress * 0.3);
    }

    // Apply film grain
    if (params.filmGrain > 0) {
      this.applyFilmGrain(ctx, params.filmGrain * effectiveProgress);
    }

    // Apply chromatic aberration
    if (params.chromaticAberration > 0) {
      this.applyChromaticAberration(ctx, params.chromaticAberration * effectiveProgress);
    }

    // Copy to main canvas
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.ctx.drawImage(this.offscreenCanvas, 0, 0);
  }

  /**
   * Draw cursor
   */
  drawCursor(
    cursorStyle: CursorStyle,
    x: number,
    y: number,
    isClicking: boolean = false,
    clickProgress: number = 0
  ): void {
    const ctx = this.ctx;

    // Parse and draw SVG cursor
    const img = new Image();
    const svgBlob = new Blob([cursorStyle.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);

    // For immediate drawing, we'll use a pre-rendered approach
    // In practice, cursors should be pre-rendered to ImageBitmap

    ctx.save();

    // Apply click animation
    if (isClicking && cursorStyle.clickAnimation) {
      const anim = cursorStyle.clickAnimation;
      let scale = 1;

      switch (anim.type) {
        case 'pulse':
          scale = 1 + (anim.scale! - 1) * Math.sin(clickProgress * Math.PI);
          break;
        case 'shrink':
          scale = 1 - (1 - anim.scale!) * Math.sin(clickProgress * Math.PI);
          break;
      }

      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.translate(-x, -y);
    }

    // Draw cursor (simplified - would use cached image in production)
    const cursorX = x - cursorStyle.hotspot.x;
    const cursorY = y - cursorStyle.hotspot.y;

    // Draw a simple cursor shape for now
    ctx.beginPath();
    ctx.moveTo(cursorX, cursorY);
    ctx.lineTo(cursorX, cursorY + cursorStyle.size * 0.875);
    ctx.lineTo(cursorX + cursorStyle.size * 0.25, cursorY + cursorStyle.size * 0.625);
    ctx.lineTo(cursorX + cursorStyle.size * 0.4375, cursorY + cursorStyle.size);
    ctx.lineTo(cursorX + cursorStyle.size * 0.5625, cursorY + cursorStyle.size * 0.9375);
    ctx.lineTo(cursorX + cursorStyle.size * 0.375, cursorY + cursorStyle.size * 0.5625);
    ctx.lineTo(cursorX + cursorStyle.size * 0.75, cursorY + cursorStyle.size * 0.5625);
    ctx.closePath();

    // Add glow if specified
    if (cursorStyle.glowColor) {
      ctx.shadowColor = cursorStyle.glowColor;
      ctx.shadowBlur = 10;
    }

    ctx.fillStyle = '#4da6ff';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    URL.revokeObjectURL(url);
  }

  /**
   * Draw annotation popup with typewriter effect
   */
  drawAnnotation(
    annotation: Annotation,
    progress: number,
    typewriterProgress: number
  ): void {
    const ctx = this.ctx;
    const padding = 16;
    const maxWidth = 400;
    const fontSize = 16;
    const lineHeight = 24;

    // Calculate visible text based on typewriter progress
    const visibleLength = Math.floor(annotation.text.length * typewriterProgress);
    const visibleText = annotation.text.substring(0, visibleLength);

    // Word wrap the text
    ctx.font = `${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    const lines = this.wrapText(visibleText, maxWidth - padding * 2);

    // Calculate popup dimensions
    const popupWidth = maxWidth;
    const popupHeight = padding * 2 + lines.length * lineHeight + 40; // Extra space for header

    // Position popup intelligently
    let popupX = annotation.position.x + 20;
    let popupY = annotation.position.y + 20;

    // Keep within bounds
    if (popupX + popupWidth > this.width - 20) {
      popupX = annotation.position.x - popupWidth - 20;
    }
    if (popupY + popupHeight > this.height - 20) {
      popupY = this.height - popupHeight - 20;
    }

    // Fade in animation
    const alpha = Math.min(1, progress * 2);
    ctx.globalAlpha = alpha;

    // Draw popup background
    ctx.save();

    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;

    // Background
    ctx.fillStyle = '#ffffff';
    this.roundRect(ctx, popupX, popupY, popupWidth, popupHeight, 12);
    ctx.fill();

    ctx.shadowBlur = 0;

    // Header bar
    ctx.fillStyle = '#f5f5f7';
    this.roundRect(ctx, popupX, popupY, popupWidth, 40, 12, true, false);
    ctx.fill();

    // Header text
    ctx.fillStyle = '#86868b';
    ctx.font = `500 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText('Annotation', popupX + padding, popupY + 26);

    // Divider
    ctx.strokeStyle = '#e5e5e7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(popupX, popupY + 40);
    ctx.lineTo(popupX + popupWidth, popupY + 40);
    ctx.stroke();

    // Main text
    ctx.fillStyle = '#1d1d1f';
    ctx.font = `${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

    lines.forEach((line, index) => {
      ctx.fillText(line, popupX + padding, popupY + 60 + index * lineHeight);
    });

    // Typewriter cursor
    if (typewriterProgress < 1) {
      const lastLine = lines[lines.length - 1] || '';
      const cursorX = popupX + padding + ctx.measureText(lastLine).width + 2;
      const cursorY = popupY + 60 + (lines.length - 1) * lineHeight;

      // Blinking cursor
      if (Math.floor(Date.now() / 500) % 2 === 0) {
        ctx.fillStyle = '#007aff';
        ctx.fillRect(cursorX, cursorY - fontSize + 2, 2, fontSize);
      }
    }

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // ============================================================================
  // Effect Methods
  // ============================================================================

  private applySpotlight(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    intensity: number,
    color: string
  ): void {
    // Create radial gradient for spotlight
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 2);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${intensity * 0.3})`);
    gradient.addColorStop(1, `rgba(0, 0, 0, ${intensity * 0.7})`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private applyVignette(ctx: CanvasRenderingContext2D, intensity: number): void {
    const gradient = ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      this.width * 0.2,
      this.width / 2,
      this.height / 2,
      this.width * 0.8
    );
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(1, `rgba(0, 0, 0, ${intensity})`);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private applyBlurEffect(ctx: CanvasRenderingContext2D, amount: number): void {
    // Simulated blur using multiple semi-transparent draws
    // Real blur would use ctx.filter = `blur(${amount}px)` but that's slow
    ctx.globalAlpha = 0.1;
    for (let i = 0; i < Math.min(amount, 5); i++) {
      ctx.drawImage(this.offscreenCanvas, i, 0);
      ctx.drawImage(this.offscreenCanvas, -i, 0);
      ctx.drawImage(this.offscreenCanvas, 0, i);
      ctx.drawImage(this.offscreenCanvas, 0, -i);
    }
    ctx.globalAlpha = 1;
  }

  private applyLetterbox(ctx: CanvasRenderingContext2D, progress: number): void {
    const barHeight = this.height * 0.1 * progress;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.width, barHeight);
    ctx.fillRect(0, this.height - barHeight, this.width, barHeight);
  }

  private applyColorTint(ctx: CanvasRenderingContext2D, color: string, intensity: number): void {
    ctx.globalAlpha = intensity;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.globalAlpha = 1;
  }

  private applyFilmGrain(ctx: CanvasRenderingContext2D, intensity: number): void {
    const imageData = ctx.getImageData(0, 0, this.width, this.height);
    const data = imageData.data;
    const grainAmount = intensity * 30;

    // Add random noise to pixels (sparse for performance)
    for (let i = 0; i < data.length; i += 16) {
      const noise = (Math.random() - 0.5) * grainAmount;
      data[i] = Math.max(0, Math.min(255, data[i] + noise));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
    }

    ctx.putImageData(imageData, 0, 0);
  }

  private applyChromaticAberration(ctx: CanvasRenderingContext2D, intensity: number): void {
    const offset = Math.round(intensity * 5);
    if (offset < 1) return;

    // This is a simplified chromatic aberration
    // Real implementation would separate RGB channels
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.1 * intensity;

    ctx.drawImage(this.offscreenCanvas, offset, 0);
    ctx.drawImage(this.offscreenCanvas, -offset, 0);

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }

  // ============================================================================
  // Utility Methods
  // ============================================================================

  private wrapText(text: string, maxWidth: number): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    words.forEach((word) => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const metrics = this.ctx.measureText(testLine);

      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    topOnly: boolean = false,
    bottomOnly: boolean = false
  ): void {
    ctx.beginPath();

    if (topOnly) {
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height);
      ctx.lineTo(x, y + height);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
    } else if (bottomOnly) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + width, y);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
    }

    ctx.closePath();
  }

  /**
   * Get canvas for direct manipulation
   */
  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  /**
   * Get context for direct manipulation
   */
  getContext(): CanvasRenderingContext2D {
    return this.ctx;
  }
}

// ============================================================================
// Timeline Renderer - Renders recording timeline to video frames
// ============================================================================

export class TimelineRenderer {
  private renderer: EffectsRenderer;
  private timeline: RecordingTimeline;
  private preset: MotionPreset;
  private cursor: CursorStyle;

  constructor(
    canvas: HTMLCanvasElement,
    timeline: RecordingTimeline,
    preset: MotionPreset,
    cursor: CursorStyle
  ) {
    this.renderer = new EffectsRenderer(canvas);
    this.timeline = timeline;
    this.preset = preset;
    this.cursor = cursor;
  }

  /**
   * Render a specific frame by timestamp
   */
  renderFrame(
    timestamp: number,
    sourceImage: CanvasImageSource
  ): void {
    // Find cursor position at this timestamp
    const cursorPos = this.getCursorPositionAt(timestamp);

    // Find if we're in a zoom animation
    const zoomState = this.getZoomStateAt(timestamp);

    // Find current annotation
    const annotation = this.getAnnotationAt(timestamp);

    if (zoomState) {
      // We're in a zoom animation
      this.renderer.drawFrame(
        sourceImage,
        zoomState.clickPosition,
        zoomState.progress,
        this.preset,
        zoomState.isZoomingIn
      );
    } else {
      // Normal view - just draw source
      this.renderer.getContext().drawImage(
        sourceImage,
        0,
        0,
        this.renderer.getCanvas().width,
        this.renderer.getCanvas().height
      );
    }

    // Draw cursor
    this.renderer.drawCursor(this.cursor, cursorPos.x, cursorPos.y);

    // Draw annotation if present
    if (annotation) {
      this.renderer.drawAnnotation(
        annotation.annotation,
        annotation.fadeProgress,
        annotation.typewriterProgress
      );
    }
  }

  private getCursorPositionAt(timestamp: number): { x: number; y: number } {
    const samples = this.timeline.cursorSamples;

    // Binary search for closest sample
    let left = 0;
    let right = samples.length - 1;

    while (left < right - 1) {
      const mid = Math.floor((left + right) / 2);
      if (samples[mid].t <= timestamp) {
        left = mid;
      } else {
        right = mid;
      }
    }

    // Interpolate between samples
    if (left === right || samples[right].t === samples[left].t) {
      return { x: samples[left]?.x || 0, y: samples[left]?.y || 0 };
    }

    const t = (timestamp - samples[left].t) / (samples[right].t - samples[left].t);
    return {
      x: samples[left].x + (samples[right].x - samples[left].x) * t,
      y: samples[left].y + (samples[right].y - samples[left].y) * t,
    };
  }

  private getZoomStateAt(timestamp: number): {
    clickPosition: { x: number; y: number };
    progress: number;
    isZoomingIn: boolean;
  } | null {
    const zoomDuration = this.preset.params.zoomDuration;

    for (const event of this.timeline.events) {
      if (event.type !== 'click') continue;

      // Check if we're in zoom-in phase
      const zoomInStart = event.timestamp;
      const zoomInEnd = zoomInStart + zoomDuration;

      if (timestamp >= zoomInStart && timestamp < zoomInEnd) {
        return {
          clickPosition: event.position,
          progress: (timestamp - zoomInStart) / zoomDuration,
          isZoomingIn: true,
        };
      }

      // Check if we're in annotation display phase (fully zoomed)
      const annotation = this.timeline.annotations.find(
        (a) => Math.abs(a.timestamp - event.timestamp) < 100
      );

      if (annotation) {
        const annotationEnd = zoomInEnd + annotation.displayDuration;
        const zoomOutEnd = annotationEnd + zoomDuration;

        if (timestamp >= zoomInEnd && timestamp < annotationEnd) {
          return {
            clickPosition: event.position,
            progress: 1,
            isZoomingIn: true,
          };
        }

        // Check if we're in zoom-out phase
        if (timestamp >= annotationEnd && timestamp < zoomOutEnd) {
          return {
            clickPosition: event.position,
            progress: (timestamp - annotationEnd) / zoomDuration,
            isZoomingIn: false,
          };
        }
      }
    }

    return null;
  }

  private getAnnotationAt(timestamp: number): {
    annotation: Annotation;
    fadeProgress: number;
    typewriterProgress: number;
  } | null {
    const zoomDuration = this.preset.params.zoomDuration;
    const fadeInDuration = 300;

    for (const annotation of this.timeline.annotations) {
      const annotationStart = annotation.timestamp + zoomDuration;
      const annotationEnd = annotationStart + annotation.displayDuration;

      if (timestamp >= annotationStart && timestamp < annotationEnd) {
        const elapsed = timestamp - annotationStart;
        const fadeProgress = Math.min(1, elapsed / fadeInDuration);

        // Calculate typewriter progress based on typing speed
        const typewriterDuration = annotation.text.length * (60000 / annotation.typingSpeed / 5);
        const typewriterProgress = Math.min(1, elapsed / typewriterDuration);

        return { annotation, fadeProgress, typewriterProgress };
      }
    }

    return null;
  }
}
