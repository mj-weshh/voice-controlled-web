/**
 * Linear-interpolation resampler.
 *
 * Most browsers honor the `sampleRate` hint passed to the `AudioContext`
 * constructor, in which case this is a no-op (`inputRate === outputRate`).
 * It exists as a safety net for the browsers/devices that ignore the hint
 * and keep capturing at their native rate (commonly 44100/48000Hz).
 *
 * @param input - PCM samples at `inputRate`.
 * @param inputRate - The actual sample rate the audio was captured at.
 * @param outputRate - The sample rate the rest of the pipeline expects.
 * @returns PCM samples resampled to `outputRate`. Returns `input` unchanged
 *   when the rates already match.
 */
export function resampleLinear(
  input: Float32Array,
  inputRate: number,
  outputRate: number,
): Float32Array {
  if (inputRate === outputRate) return input;

  const ratio = inputRate / outputRate;
  const outputLength = Math.round(input.length / ratio);
  const output = new Float32Array(outputLength);

  for (let i = 0; i < outputLength; i++) {
    const sourceIndex = i * ratio;
    const low = Math.floor(sourceIndex);
    const high = Math.min(low + 1, input.length - 1);
    const frac = sourceIndex - low;
    output[i] = input[low] * (1 - frac) + input[high] * frac;
  }

  return output;
}
