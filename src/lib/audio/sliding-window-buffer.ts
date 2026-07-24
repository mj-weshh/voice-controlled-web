import { WINDOW_SAMPLES } from "./constants";

/**
 * Fixed-size ring buffer holding the last `WINDOW_SAMPLES` (1 second) of
 * PCM audio. Allocates its backing `Float32Array` once and reuses it for
 * the buffer's lifetime (docs/RULES.md §5).
 */
export class SlidingWindowBuffer {
  private readonly buffer = new Float32Array(WINDOW_SAMPLES);
  private writeIndex = 0;
  private samplesWritten = 0;

  /** Appends a chunk of PCM samples, overwriting the oldest audio. */
  push(chunk: Float32Array): void {
    for (let i = 0; i < chunk.length; i++) {
      this.buffer[this.writeIndex] = chunk[i];
      this.writeIndex = (this.writeIndex + 1) % WINDOW_SAMPLES;
    }
    this.samplesWritten += chunk.length;
  }

  /** True once the buffer has received a full second of audio. */
  get isFull(): boolean {
    return this.samplesWritten >= WINDOW_SAMPLES;
  }

  /**
   * Returns a linear (unwrapped) copy of the last second of audio, oldest
   * sample first. Allocates a new array per call — acceptable at the 2Hz
   * emit rate this is called at (docs/ARCHITECTURE.md 4A).
   */
  snapshot(): Float32Array {
    const out = new Float32Array(WINDOW_SAMPLES);
    out.set(this.buffer.subarray(this.writeIndex));
    out.set(this.buffer.subarray(0, this.writeIndex), WINDOW_SAMPLES - this.writeIndex);
    return out;
  }
}
