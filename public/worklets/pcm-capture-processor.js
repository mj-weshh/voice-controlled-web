// AudioWorkletProcessor: captures raw PCM audio off the main UI thread and
// forwards fixed-size chunks to the main thread via its MessagePort.
//
// Per docs/RULES.md ("The AudioWorklet should only capture sound"), this
// file does no FFT or mel-spectrogram math — that happens in
// src/lib/audio/mel-spectrogram.ts, on the main thread, once every ~500ms.
//
// Plain JS (not TypeScript): worklets run in their own global scope,
// loaded via `audioContext.audioWorklet.addModule(url)` as a static file,
// not through Next.js's normal module bundling.

const CHUNK_SIZE = 2048;

class PCMCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this._buffer = new Float32Array(CHUNK_SIZE);
    this._writeIndex = 0;
  }

  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;

    for (let i = 0; i < channel.length; i++) {
      this._buffer[this._writeIndex++] = channel[i];
      if (this._writeIndex === CHUNK_SIZE) {
        const chunk = this._buffer.slice(0);
        this.port.postMessage(chunk, [chunk.buffer]);
        this._writeIndex = 0;
      }
    }

    return true;
  }
}

registerProcessor("pcm-capture-processor", PCMCaptureProcessor);
