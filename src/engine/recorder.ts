// ============================================================================
// Recording Engine
// Captures cursor movements, clicks, and DOM state (NOT video frames)
// Memory efficient: ~1MB for 3 minutes of recording
// ============================================================================

import {
  RecordingTimeline,
  RecordingEvent,
  CursorSample,
  DOMSnapshot,
  Annotation,
} from '../types';

/**
 * Recording Engine - Captures user interactions without video frames
 * Records: cursor positions (8 bytes/sample), events (~100 bytes each),
 * DOM snapshots (~150KB each), annotations (~600 bytes each)
 */
export class RecordingEngine {
  private isRecording: boolean = false;
  private startTime: number = 0;
  private cursorSamples: CursorSample[] = [];
  private events: RecordingEvent[] = [];
  private snapshots: DOMSnapshot[] = [];
  private annotations: Annotation[] = [];
  private animationFrameId: number | null = null;
  private lastCursorX: number = 0;
  private lastCursorY: number = 0;
  private motionPresetId: string = 'smooth-glide';
  private cursorStyleId: string = 'gradient-blue-purple';
  private resolution: { width: number; height: number } = { width: 1920, height: 1080 };
  private onEventCallback?: (event: RecordingEvent) => void;
  private captureTarget: HTMLElement | null = null;

  constructor() {
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleClick = this.handleClick.bind(this);
    this.handleScroll = this.handleScroll.bind(this);
    this.handleKeyPress = this.handleKeyPress.bind(this);
  }

  /**
   * Set the motion preset for this recording
   */
  setMotionPreset(presetId: string): void {
    this.motionPresetId = presetId;
  }

  /**
   * Set the cursor style for this recording
   */
  setCursorStyle(cursorId: string): void {
    this.cursorStyleId = cursorId;
  }

  /**
   * Set recording resolution
   */
  setResolution(width: number, height: number): void {
    this.resolution = { width, height };
  }

  /**
   * Set callback for when events are recorded
   */
  onEvent(callback: (event: RecordingEvent) => void): void {
    this.onEventCallback = callback;
  }

  /**
   * Set the element to capture (for screen recording overlay)
   */
  setCaptureTarget(element: HTMLElement): void {
    this.captureTarget = element;
  }

  /**
   * Start recording
   */
  start(): void {
    if (this.isRecording) return;

    this.isRecording = true;
    this.startTime = performance.now();
    this.cursorSamples = [];
    this.events = [];
    this.annotations = [];

    // Take initial DOM snapshot
    this.takeSnapshot();

    // Add event listeners
    document.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    document.addEventListener('click', this.handleClick);
    document.addEventListener('scroll', this.handleScroll, { passive: true });
    document.addEventListener('keydown', this.handleKeyPress);

    // Start cursor sampling at 60fps
    this.startCursorSampling();

    console.log('[RecordingEngine] Recording started');
  }

  /**
   * Stop recording
   */
  stop(): RecordingTimeline {
    if (!this.isRecording) {
      return this.createEmptyTimeline();
    }

    this.isRecording = false;

    // Remove event listeners
    document.removeEventListener('mousemove', this.handleMouseMove);
    document.removeEventListener('click', this.handleClick);
    document.removeEventListener('scroll', this.handleScroll);
    document.removeEventListener('keydown', this.handleKeyPress);

    // Stop cursor sampling
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    const endTime = performance.now();
    const duration = endTime - this.startTime;

    console.log(`[RecordingEngine] Recording stopped. Duration: ${(duration / 1000).toFixed(2)}s`);
    console.log(`[RecordingEngine] Cursor samples: ${this.cursorSamples.length}`);
    console.log(`[RecordingEngine] Events: ${this.events.length}`);
    console.log(`[RecordingEngine] Annotations: ${this.annotations.length}`);

    return this.createTimeline(duration);
  }

  /**
   * Check if currently recording
   */
  isActive(): boolean {
    return this.isRecording;
  }

  /**
   * Add an annotation at the current timestamp
   */
  addAnnotation(
    text: string,
    position: { x: number; y: number },
    elementSelector: string,
    zoomState: { scale: number; translation: { x: number; y: number } },
    typingPattern: number[] = []
  ): Annotation {
    const timestamp = performance.now() - this.startTime;

    const annotation: Annotation = {
      id: `annot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp,
      text,
      position,
      elementSelector,
      typingSpeed: this.calculateTypingSpeed(text, typingPattern),
      typingPattern,
      zoomState,
      motionPresetId: this.motionPresetId,
      displayDuration: this.calculateDisplayDuration(text),
    };

    this.annotations.push(annotation);
    console.log(`[RecordingEngine] Annotation added: "${text.substring(0, 50)}..."`);

    return annotation;
  }

  /**
   * Get current timestamp since recording started
   */
  getCurrentTimestamp(): number {
    if (!this.isRecording) return 0;
    return performance.now() - this.startTime;
  }

  /**
   * Get memory usage estimate
   */
  getMemoryUsage(): { bytes: number; description: string } {
    const cursorBytes = this.cursorSamples.length * 8;
    const eventBytes = this.events.length * 100;
    const snapshotBytes = this.snapshots.length * 150000;
    const annotationBytes = this.annotations.length * 600;
    const totalBytes = cursorBytes + eventBytes + snapshotBytes + annotationBytes;

    return {
      bytes: totalBytes,
      description: `Cursor: ${(cursorBytes / 1024).toFixed(1)}KB, Events: ${(eventBytes / 1024).toFixed(1)}KB, Snapshots: ${(snapshotBytes / 1024).toFixed(1)}KB, Annotations: ${(annotationBytes / 1024).toFixed(1)}KB`,
    };
  }

  // ============================================================================
  // Private Methods
  // ============================================================================

  private startCursorSampling(): void {
    const sampleCursor = () => {
      if (!this.isRecording) return;

      const timestamp = performance.now() - this.startTime;

      // Only record if cursor has moved
      if (this.lastCursorX !== 0 || this.lastCursorY !== 0) {
        this.cursorSamples.push({
          x: Math.round(this.lastCursorX),
          y: Math.round(this.lastCursorY),
          t: Math.round(timestamp),
        });
      }

      this.animationFrameId = requestAnimationFrame(sampleCursor);
    };

    this.animationFrameId = requestAnimationFrame(sampleCursor);
  }

  private handleMouseMove(e: MouseEvent): void {
    this.lastCursorX = e.clientX;
    this.lastCursorY = e.clientY;
  }

  private handleClick(e: MouseEvent): void {
    if (!this.isRecording) return;

    const target = e.target as HTMLElement;
    const timestamp = performance.now() - this.startTime;

    const event: RecordingEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'click',
      timestamp,
      position: { x: e.clientX, y: e.clientY },
      elementSelector: this.getElementSelector(target),
      elementBounds: target.getBoundingClientRect(),
      metadata: {
        tagName: target.tagName,
        className: target.className,
        id: target.id,
        textContent: target.textContent?.substring(0, 100),
      },
    };

    this.events.push(event);
    this.onEventCallback?.(event);

    console.log(`[RecordingEngine] Click recorded at (${e.clientX}, ${e.clientY})`);
  }

  private handleScroll(e: Event): void {
    if (!this.isRecording) return;

    const timestamp = performance.now() - this.startTime;
    const target = e.target as HTMLElement;

    const event: RecordingEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'scroll',
      timestamp,
      position: {
        x: window.scrollX || document.documentElement.scrollLeft,
        y: window.scrollY || document.documentElement.scrollTop,
      },
      elementSelector: target === document ? 'document' : this.getElementSelector(target),
      metadata: {
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      },
    };

    this.events.push(event);
  }

  private handleKeyPress(e: KeyboardEvent): void {
    if (!this.isRecording) return;

    const timestamp = performance.now() - this.startTime;
    const target = e.target as HTMLElement;

    // Only record if typing in an input field
    if (!['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

    const event: RecordingEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'keypress',
      timestamp,
      position: { x: this.lastCursorX, y: this.lastCursorY },
      elementSelector: this.getElementSelector(target),
      metadata: {
        key: e.key,
        code: e.code,
      },
    };

    this.events.push(event);
  }

  private takeSnapshot(): void {
    const timestamp = performance.now() - this.startTime;

    // In a real implementation, this would capture the DOM state
    // For now, we create a placeholder
    const snapshot: DOMSnapshot = {
      id: `snap-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp,
      html: document.documentElement.outerHTML.substring(0, 150000), // Limit size
      css: '', // Would collect computed styles
      scrollPosition: {
        x: window.scrollX || 0,
        y: window.scrollY || 0,
      },
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
      },
    };

    this.snapshots.push(snapshot);
    console.log(`[RecordingEngine] Snapshot taken at ${timestamp}ms`);
  }

  private getElementSelector(element: HTMLElement): string {
    const parts: string[] = [];
    let current: HTMLElement | null = element;

    while (current && current !== document.body) {
      let selector = current.tagName.toLowerCase();

      if (current.id) {
        selector += `#${current.id}`;
        parts.unshift(selector);
        break;
      }

      if (current.className) {
        const classes = current.className.split(' ').filter(Boolean).slice(0, 2);
        if (classes.length > 0) {
          selector += `.${classes.join('.')}`;
        }
      }

      // Add nth-child for specificity
      const parent = current.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(
          (s) => s.tagName === current!.tagName
        );
        if (siblings.length > 1) {
          const index = siblings.indexOf(current) + 1;
          selector += `:nth-child(${index})`;
        }
      }

      parts.unshift(selector);
      current = current.parentElement;

      // Limit depth
      if (parts.length > 5) break;
    }

    return parts.join(' > ');
  }

  private calculateTypingSpeed(text: string, typingPattern: number[]): number {
    if (typingPattern.length === 0) return 60; // Default 60 WPM

    const totalMs = typingPattern.reduce((sum, ms) => sum + ms, 0);
    const words = text.split(/\s+/).length;
    const minutes = totalMs / 60000;

    return Math.round(words / minutes) || 60;
  }

  private calculateDisplayDuration(text: string): number {
    // Roughly 200ms per word for comfortable reading
    const words = text.split(/\s+/).length;
    return Math.max(2000, words * 200 + 1000); // Minimum 2 seconds
  }

  private createEmptyTimeline(): RecordingTimeline {
    return {
      id: `timeline-${Date.now()}`,
      startTime: 0,
      endTime: 0,
      duration: 0,
      cursorSamples: [],
      events: [],
      annotations: [],
      snapshots: [],
      motionPresetId: this.motionPresetId,
      cursorStyleId: this.cursorStyleId,
      resolution: this.resolution,
      frameRate: 60,
    };
  }

  private createTimeline(duration: number): RecordingTimeline {
    return {
      id: `timeline-${Date.now()}`,
      startTime: this.startTime,
      endTime: this.startTime + duration,
      duration,
      cursorSamples: this.cursorSamples,
      events: this.events,
      annotations: this.annotations,
      snapshots: this.snapshots,
      motionPresetId: this.motionPresetId,
      cursorStyleId: this.cursorStyleId,
      resolution: this.resolution,
      frameRate: 60,
    };
  }
}

// Singleton instance for the app
export const recorder = new RecordingEngine();
