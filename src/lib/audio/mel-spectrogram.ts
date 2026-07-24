import { FFT_SIZE, HOP_SIZE, N_FRAMES, N_MELS, WINDOW_SAMPLES, WINDOW_SIZE } from "./constants";
import { fftInPlace } from "./fft";
import { MEL_FILTERBANK } from "./mel-filterbank";

function createHannWindow(size: number): Float32Array {
  const window = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    window[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (size - 1));
  }
  return window;
}

const HANN_WINDOW = createHannWindow(WINDOW_SIZE);

// Reused scratch buffers — this runs at ~2Hz (docs/RULES.md §5: reuse
// typed arrays instead of allocating fresh ones every frame).
const PAD = Math.floor(WINDOW_SIZE / 2);
const paddedSamples = new Float32Array(WINDOW_SAMPLES + 2 * PAD);
const frame = new Float32Array(WINDOW_SIZE);
const re = new Float32Array(FFT_SIZE);
const im = new Float32Array(FFT_SIZE);
const powerSpectrum = new Float32Array(FFT_SIZE / 2 + 1);

/**
 * Converts 1 second of PCM audio into a log-mel spectrogram.
 *
 * @param samples - Exactly `WINDOW_SAMPLES` (16000) PCM samples at 16kHz.
 * @returns A flattened `Float32Array` of length `N_MELS * N_FRAMES` (40 x
 *   101 = 4040), row-major by mel band — reshape to `[1, 1, 40, 101]` to
 *   match the PyTorch model's input tensor (docs/ARCHITECTURE.md §4C).
 * @throws {Error} If `samples.length !== WINDOW_SAMPLES`.
 */
export function computeMelSpectrogram(samples: Float32Array): Float32Array {
  if (samples.length !== WINDOW_SAMPLES) {
    throw new Error(`computeMelSpectrogram: expected ${WINDOW_SAMPLES} samples, got ${samples.length}`);
  }

  // Center-pad so frame `f`'s window is centered on sample `f * HOP_SIZE`,
  // matching the librosa-style framing constants.ts's N_FRAMES assumes.
  paddedSamples.fill(0);
  paddedSamples.set(samples, PAD);

  const output = new Float32Array(N_MELS * N_FRAMES);

  for (let f = 0; f < N_FRAMES; f++) {
    const start = f * HOP_SIZE;
    frame.set(paddedSamples.subarray(start, start + WINDOW_SIZE));

    re.fill(0);
    im.fill(0);
    for (let i = 0; i < WINDOW_SIZE; i++) {
      re[i] = frame[i] * HANN_WINDOW[i];
    }

    fftInPlace(re, im);

    for (let bin = 0; bin < powerSpectrum.length; bin++) {
      powerSpectrum[bin] = re[bin] * re[bin] + im[bin] * im[bin];
    }

    for (let mel = 0; mel < N_MELS; mel++) {
      const filter = MEL_FILTERBANK[mel];
      let energy = 0;
      for (let bin = 0; bin < filter.length; bin++) {
        energy += filter[bin] * powerSpectrum[bin];
      }
      output[mel * N_FRAMES + f] = Math.log(energy + 1e-6);
    }
  }

  return output;
}
