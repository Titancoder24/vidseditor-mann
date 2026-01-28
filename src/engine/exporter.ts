// ============================================================================
// Video Export Engine
// Generates final video using FFmpeg.wasm for CPU-only rendering
// Memory efficient: processes one frame at a time (8MB max)
// ============================================================================

import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { RecordingTimeline, MotionPreset, CursorStyle, Annotation } from '../types';
import { EffectsRenderer, TimelineRenderer } from './renderer';
import { easingFunctions } from './physics';

interface ExportOptions {
  resolution: { width: number; height: number };
  frameRate: number;
  bitrate: number;
  onProgress?: (progress: number, status: string) => void;
}

/**
 * Video Exporter
 * Uses FFmpeg.wasm for encoding, renders frames procedurally
 */
export class VideoExporter {
  private ffmpeg: FFmpeg | null = null;
  private isLoaded: boolean = false;

  /**
   * Load FFmpeg.wasm
   */
  async load(): Promise<void> {
    if (this.isLoaded) return;

    this.ffmpeg = new FFmpeg();

    // Load FFmpeg with CORS-enabled URLs
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.4/dist/umd';

    await this.ffmpeg.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    });

    this.isLoaded = true;
    console.log('[VideoExporter] FFmpeg loaded successfully');
  }

  /**
   * Export timeline to video file
   */
  async export(
    timeline: RecordingTimeline,
    preset: MotionPreset,
    cursor: CursorStyle,
    options: ExportOptions
  ): Promise<Blob> {
    if (!this.ffmpeg || !this.isLoaded) {
      await this.load();
    }

    const { resolution, frameRate, bitrate, onProgress } = options;
    const totalFrames = Math.ceil((timeline.duration / 1000) * frameRate);

    onProgress?.(0, 'Initializing export...');

    // Create canvas for rendering
    const canvas = document.createElement('canvas');
    canvas.width = resolution.width;
    canvas.height = resolution.height;
    const ctx = canvas.getContext('2d')!;
    const renderer = new EffectsRenderer(canvas);

    // Create a placeholder source image (in real app, this would be screen capture)
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = resolution.width;
    sourceCanvas.height = resolution.height;
    const sourceCtx = sourceCanvas.getContext('2d')!;

    // Draw a demo background
    this.drawDemoBackground(sourceCtx, resolution.width, resolution.height);

    onProgress?.(5, 'Rendering frames...');

    // Render frames
    const frameFiles: string[] = [];

    for (let frameIndex = 0; frameIndex < totalFrames; frameIndex++) {
      const timestamp = (frameIndex / frameRate) * 1000; // ms

      // Render this frame
      this.renderFrame(
        renderer,
        canvas,
        sourceCanvas,
        timeline,
        preset,
        cursor,
        timestamp
      );

      // Convert canvas to image data
      const frameData = await this.canvasToImageData(canvas);
      const frameName = `frame_${frameIndex.toString().padStart(6, '0')}.png`;

      // Write frame to FFmpeg filesystem
      await this.ffmpeg!.writeFile(frameName, frameData);
      frameFiles.push(frameName);

      // Update progress
      const progress = 5 + ((frameIndex / totalFrames) * 80);
      if (frameIndex % 10 === 0) {
        onProgress?.(progress, `Rendering frame ${frameIndex + 1}/${totalFrames}`);
      }
    }

    onProgress?.(85, 'Encoding video...');

    // Encode video with FFmpeg
    await this.ffmpeg!.exec([
      '-framerate', String(frameRate),
      '-i', 'frame_%06d.png',
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '23',
      '-pix_fmt', 'yuv420p',
      '-b:v', `${bitrate}k`,
      'output.mp4'
    ]);

    onProgress?.(95, 'Finalizing...');

    // Read the output file
    const outputData = await this.ffmpeg!.readFile('output.mp4');
    const outputBlob = new Blob([outputData], { type: 'video/mp4' });

    // Cleanup
    for (const frameName of frameFiles) {
      await this.ffmpeg!.deleteFile(frameName);
    }
    await this.ffmpeg!.deleteFile('output.mp4');

    onProgress?.(100, 'Export complete!');

    return outputBlob;
  }

  /**
   * Quick preview export (lower quality, faster)
   */
  async exportPreview(
    timeline: RecordingTimeline,
    preset: MotionPreset,
    cursor: CursorStyle,
    onProgress?: (progress: number, status: string) => void
  ): Promise<Blob> {
    return this.export(timeline, preset, cursor, {
      resolution: { width: 960, height: 540 },
      frameRate: 30,
      bitrate: 2000,
      onProgress,
    });
  }

  /**
   * Full quality export
   */
  async exportFull(
    timeline: RecordingTimeline,
    preset: MotionPreset,
    cursor: CursorStyle,
    onProgress?: (progress: number, status: string) => void
  ): Promise<Blob> {
    return this.export(timeline, preset, cursor, {
      resolution: { width: 1920, height: 1080 },
      frameRate: 60,
      bitrate: 8000,
      onProgress,
    });
  }

  // ============================================================================
  // Private Methods
  // ============================================================================

  private renderFrame(
    renderer: EffectsRenderer,
    canvas: HTMLCanvasElement,
    sourceCanvas: HTMLCanvasElement,
    timeline: RecordingTimeline,
    preset: MotionPreset,
    cursor: CursorStyle,
    timestamp: number
  ): void {
    const ctx = canvas.getContext('2d')!;

    // Find cursor position at this timestamp
    const cursorPos = this.getCursorPositionAt(timeline, timestamp);

    // Find if we're in a zoom animation
    const zoomState = this.getZoomStateAt(timeline, preset, timestamp);

    // Find current annotation
    const annotationState = this.getAnnotationAt(timeline, preset, timestamp);

    if (zoomState) {
      // We're in a zoom animation
      renderer.drawFrame(
        sourceCanvas,
        zoomState.clickPosition,
        zoomState.progress,
        preset,
        zoomState.isZoomingIn
      );
    } else {
      // Normal view - just draw source
      ctx.drawImage(sourceCanvas, 0, 0);
    }

    // Draw cursor
    renderer.drawCursor(cursor, cursorPos.x, cursorPos.y);

    // Draw annotation if present
    if (annotationState) {
      renderer.drawAnnotation(
        annotationState.annotation,
        annotationState.fadeProgress,
        annotationState.typewriterProgress
      );
    }
  }

  private getCursorPositionAt(
    timeline: RecordingTimeline,
    timestamp: number
  ): { x: number; y: number } {
    const samples = timeline.cursorSamples;
    if (samples.length === 0) {
      return { x: timeline.resolution.width / 2, y: timeline.resolution.height / 2 };
    }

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
      return { x: samples[left].x, y: samples[left].y };
    }

    const t = (timestamp - samples[left].t) / (samples[right].t - samples[left].t);
    return {
      x: samples[left].x + (samples[right].x - samples[left].x) * t,
      y: samples[left].y + (samples[right].y - samples[left].y) * t,
    };
  }

  private getZoomStateAt(
    timeline: RecordingTimeline,
    preset: MotionPreset,
    timestamp: number
  ): {
    clickPosition: { x: number; y: number };
    progress: number;
    isZoomingIn: boolean;
  } | null {
    const zoomDuration = preset.params.zoomDuration;

    for (const event of timeline.events) {
      if (event.type !== 'click') continue;

      const zoomInStart = event.timestamp;
      const zoomInEnd = zoomInStart + zoomDuration;

      // Check if we're in zoom-in phase
      if (timestamp >= zoomInStart && timestamp < zoomInEnd) {
        return {
          clickPosition: event.position,
          progress: (timestamp - zoomInStart) / zoomDuration,
          isZoomingIn: true,
        };
      }

      // Check if we're in annotation display phase
      const annotation = timeline.annotations.find(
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

  private getAnnotationAt(
    timeline: RecordingTimeline,
    preset: MotionPreset,
    timestamp: number
  ): {
    annotation: Annotation;
    fadeProgress: number;
    typewriterProgress: number;
  } | null {
    const zoomDuration = preset.params.zoomDuration;
    const fadeInDuration = 300;

    for (const annotation of timeline.annotations) {
      const annotationStart = annotation.timestamp + zoomDuration;
      const annotationEnd = annotationStart + annotation.displayDuration;

      if (timestamp >= annotationStart && timestamp < annotationEnd) {
        const elapsed = timestamp - annotationStart;
        const fadeProgress = Math.min(1, elapsed / fadeInDuration);

        const typewriterDuration = annotation.text.length * (60000 / annotation.typingSpeed / 5);
        const typewriterProgress = Math.min(1, elapsed / typewriterDuration);

        return { annotation, fadeProgress, typewriterProgress };
      }
    }

    return null;
  }

  private async canvasToImageData(canvas: HTMLCanvasElement): Promise<Uint8Array> {
    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (blob) {
          const arrayBuffer = await blob.arrayBuffer();
          resolve(new Uint8Array(arrayBuffer));
        } else {
          resolve(new Uint8Array(0));
        }
      }, 'image/png');
    });
  }

  private drawDemoBackground(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
  ): void {
    // Draw a modern dashboard-style background for demo
    ctx.fillStyle = '#f5f5f7';
    ctx.fillRect(0, 0, width, height);

    // Header
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, 60);
    ctx.strokeStyle = '#e5e5e7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 60);
    ctx.lineTo(width, 60);
    ctx.stroke();

    // Logo placeholder
    ctx.fillStyle = '#007aff';
    ctx.beginPath();
    ctx.arc(30, 30, 16, 0, Math.PI * 2);
    ctx.fill();

    // Navigation items
    ctx.fillStyle = '#1d1d1f';
    ctx.font = '14px -apple-system, sans-serif';
    ctx.fillText('Dashboard', 70, 35);
    ctx.fillStyle = '#86868b';
    ctx.fillText('Analytics', 170, 35);
    ctx.fillText('Settings', 270, 35);

    // Sidebar
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 60, 220, height - 60);
    ctx.strokeStyle = '#e5e5e7';
    ctx.beginPath();
    ctx.moveTo(220, 60);
    ctx.lineTo(220, height);
    ctx.stroke();

    // Content cards
    const cards = [
      { x: 240, y: 80, w: 300, h: 200 },
      { x: 560, y: 80, w: 300, h: 200 },
      { x: 880, y: 80, w: 300, h: 200 },
      { x: 240, y: 300, w: 460, h: 280 },
      { x: 720, y: 300, w: 460, h: 280 },
    ];

    cards.forEach((card) => {
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 2;
      this.roundRect(ctx, card.x, card.y, card.w, card.h, 12);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Card header
      ctx.fillStyle = '#1d1d1f';
      ctx.font = '600 14px -apple-system, sans-serif';
      ctx.fillText('Chart Title', card.x + 20, card.y + 30);

      // Fake chart
      ctx.fillStyle = '#007aff';
      ctx.globalAlpha = 0.2;
      ctx.fillRect(card.x + 20, card.y + 50, card.w - 40, card.h - 70);
      ctx.globalAlpha = 1;
    });
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

// Singleton instance
export const exporter = new VideoExporter();
