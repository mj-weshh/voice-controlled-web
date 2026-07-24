/**
 * In-place iterative radix-2 Cooley-Tukey FFT.
 *
 * @param re - Real components, modified in place. Length must be a power of 2.
 * @param im - Imaginary components, modified in place. Must match `re.length`.
 * @throws {Error} If `re`/`im` differ in length or their length isn't a power of 2.
 */
export function fftInPlace(re: Float32Array, im: Float32Array): void {
  const n = re.length;
  if (n !== im.length || (n & (n - 1)) !== 0) {
    throw new Error("fftInPlace: re/im must have equal, power-of-2 length");
  }

  // Bit-reversal permutation.
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const tempRe = re[i];
      re[i] = re[j];
      re[j] = tempRe;
      const tempIm = im[i];
      im[i] = im[j];
      im[j] = tempIm;
    }
  }

  // Iterative Cooley-Tukey butterfly passes.
  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const angleStep = (-2 * Math.PI) / len;
    for (let start = 0; start < n; start += len) {
      for (let k = 0; k < half; k++) {
        const angle = angleStep * k;
        const wr = Math.cos(angle);
        const wi = Math.sin(angle);
        const evenIndex = start + k;
        const oddIndex = start + k + half;
        const tr = re[oddIndex] * wr - im[oddIndex] * wi;
        const ti = re[oddIndex] * wi + im[oddIndex] * wr;
        re[oddIndex] = re[evenIndex] - tr;
        im[oddIndex] = im[evenIndex] - ti;
        re[evenIndex] += tr;
        im[evenIndex] += ti;
      }
    }
  }
}
