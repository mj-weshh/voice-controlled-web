/**
 * Signal-processing constants for the audio capture pipeline. These
 * determine the mel-spectrogram's shape, which must match Waweru's
 * PyTorch tensor shape: `[1, 1, 40, 101]` (docs/ARCHITECTURE.md §4C).
 */

/** Target sample rate — Google Speech Commands models expect 16kHz. */
export const SAMPLE_RATE = 16000;

/** FFT analysis window: 25ms, a standard speech-frame length. */
export const WINDOW_MS = 25;
export const WINDOW_SIZE = Math.round((SAMPLE_RATE * WINDOW_MS) / 1000); // 400 samples

/** Hop between frames: 10ms. */
export const HOP_MS = 10;
export const HOP_SIZE = Math.round((SAMPLE_RATE * HOP_MS) / 1000); // 160 samples

/** Next power of 2 >= WINDOW_SIZE, required by the radix-2 FFT. */
export const FFT_SIZE = 512;

/** Mel filterbank size (frequency axis of the spectrogram). */
export const N_MELS = 40;

/** The sliding window covers exactly 1 second of audio. */
export const WINDOW_DURATION_MS = 1000;
export const WINDOW_SAMPLES = (SAMPLE_RATE * WINDOW_DURATION_MS) / 1000; // 16000 samples

/**
 * Time-frame count (time axis of the spectrogram), using the standard
 * librosa `center=True` framing formula: `floor(n_samples / hop) + 1`.
 * With 16000 samples and a 160-sample hop, this is 101 — matching
 * docs/ARCHITECTURE.md and docs/PRD.md exactly.
 */
export const N_FRAMES = Math.floor(WINDOW_SAMPLES / HOP_SIZE) + 1;

/** The sliding window emits a new spectrogram every 500ms of audio. */
export const EMIT_INTERVAL_MS = 500;
export const EMIT_INTERVAL_SAMPLES = (SAMPLE_RATE * EMIT_INTERVAL_MS) / 1000; // 8000 samples
