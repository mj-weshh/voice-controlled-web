import { EMIT_INTERVAL_SAMPLES, SAMPLE_RATE } from "./constants";
import { computeMelSpectrogram } from "./mel-spectrogram";
import { resampleLinear } from "./resample";
import { SlidingWindowBuffer } from "./sliding-window-buffer";

const WORKLET_URL = "/worklets/pcm-capture-processor.js";
const WORKLET_NAME = "pcm-capture-processor";

/** Thrown by `AudioCaptureEngine.start()` when the browser has no Web Audio / getUserMedia support. */
export class MicUnsupportedError extends Error {
  constructor() {
    super("This browser does not support microphone capture (getUserMedia/AudioWorklet).");
    this.name = "MicUnsupportedError";
  }
}

export interface SpectrogramEvent {
  /** Flattened 40 x 101 log-mel spectrogram — see mel-spectrogram.ts. */
  data: Float32Array;
  timestamp: number;
}

type SpectrogramListener = (event: SpectrogramEvent) => void;

/**
 * Owns the Web Audio graph end to end: microphone permission, the
 * `AudioContext`, the PCM-capture `AudioWorkletNode`, the sliding-window
 * buffer, and mel-spectrogram computation.
 *
 * Emits a `SpectrogramEvent` roughly every 500ms of captured audio (the
 * Observer Pattern from docs/ARCHITECTURE.md §4A). Phase 3's FSM/ONNX
 * integration subscribes via `onSpectrogram` — it never touches the
 * microphone or audio graph directly (docs/RULES.md §3, Dependency Inversion).
 */
export class AudioCaptureEngine {
  private audioContext: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private readonly window = new SlidingWindowBuffer();
  private samplesSinceLastEmit = 0;
  private readonly listeners = new Set<SpectrogramListener>();

  /** Subscribes to spectrogram events. Returns an unsubscribe function. */
  onSpectrogram(listener: SpectrogramListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Requests microphone access and starts the capture graph.
   *
   * @throws {MicUnsupportedError} If the browser lacks Web Audio/getUserMedia support.
   * @throws {DOMException} `NotAllowedError` if the user denies mic permission,
   *   `NotFoundError` if no microphone is available, propagated as-is from `getUserMedia`.
   */
  async start(): Promise<void> {
    if (typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      throw new MicUnsupportedError();
    }

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
    });

    const audioContext = new AudioContext({ sampleRate: SAMPLE_RATE });
    this.audioContext = audioContext;
    await audioContext.audioWorklet.addModule(WORKLET_URL);

    const source = audioContext.createMediaStreamSource(this.stream);
    const workletNode = new AudioWorkletNode(audioContext, WORKLET_NAME);
    this.workletNode = workletNode;

    workletNode.port.onmessage = (event: MessageEvent<Float32Array>) => {
      this.handleChunk(event.data, audioContext.sampleRate);
    };

    source.connect(workletNode);
  }

  /** Tears down the audio graph and releases the microphone. Safe to call multiple times. */
  stop(): void {
    this.workletNode?.port.close();
    this.workletNode?.disconnect();
    this.workletNode = null;
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
    void this.audioContext?.close();
    this.audioContext = null;
    this.samplesSinceLastEmit = 0;
  }

  private handleChunk(chunk: Float32Array, contextSampleRate: number): void {
    const resampled = resampleLinear(chunk, contextSampleRate, SAMPLE_RATE);
    this.window.push(resampled);
    this.samplesSinceLastEmit += resampled.length;

    if (this.window.isFull && this.samplesSinceLastEmit >= EMIT_INTERVAL_SAMPLES) {
      this.samplesSinceLastEmit = 0;
      const data = computeMelSpectrogram(this.window.snapshot());
      const event: SpectrogramEvent = { data, timestamp: performance.now() };
      this.listeners.forEach((listener) => listener(event));
    }
  }
}
