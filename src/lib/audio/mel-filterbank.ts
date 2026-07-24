import { FFT_SIZE, N_MELS, SAMPLE_RATE } from "./constants";

function hzToMel(hz: number): number {
  return 2595 * Math.log10(1 + hz / 700);
}

function melToHz(mel: number): number {
  return 700 * (10 ** (mel / 2595) - 1);
}

/**
 * Builds the (N_MELS x numFftBins) triangular mel filterbank matrix used to
 * project the FFT power spectrum onto the mel scale. Computed once at
 * module load since it's fixed for a given sample rate / FFT size.
 */
function createMelFilterbank(): Float32Array[] {
  const numFftBins = FFT_SIZE / 2 + 1;
  const nyquist = SAMPLE_RATE / 2;
  const minMel = hzToMel(0);
  const maxMel = hzToMel(nyquist);

  const melPoints: number[] = [];
  for (let i = 0; i < N_MELS + 2; i++) {
    melPoints.push(melToHz(minMel + ((maxMel - minMel) * i) / (N_MELS + 1)));
  }
  const binPoints = melPoints.map((hz) => Math.floor(((FFT_SIZE + 1) * hz) / SAMPLE_RATE));

  const filters: Float32Array[] = [];
  for (let m = 1; m <= N_MELS; m++) {
    const filter = new Float32Array(numFftBins);
    const left = binPoints[m - 1];
    const center = binPoints[m];
    const right = binPoints[m + 1];

    for (let bin = left; bin < center; bin++) {
      if (bin >= 0 && bin < numFftBins) filter[bin] = (bin - left) / Math.max(1, center - left);
    }
    for (let bin = center; bin < right; bin++) {
      if (bin >= 0 && bin < numFftBins) filter[bin] = (right - bin) / Math.max(1, right - center);
    }
    filters.push(filter);
  }
  return filters;
}

/** The (N_MELS x numFftBins) triangular filterbank, shared by every frame. */
export const MEL_FILTERBANK = createMelFilterbank();
