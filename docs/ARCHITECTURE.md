# System Architecture Document
## Voice-to-Action Accessibility Interface

### 1. Top-Level System Overview
The system relies on an "Edge-First" paradigm. There is no cloud AI backend. The browser acts as the microphone array, the signal processor, the inference engine, and the UI state consumer. The architecture is split into three main pipelines: the Offline ML Pipeline, the Real-Time Audio Pipeline, and the React State Engine.

### 2. Architecture Diagram (Mermaid)
```mermaid
graph TD
    subgraph Offline ML Pipeline
        A[Google Speech Commands Dataset] --> B[PyTorch CNN Training]
        B --> C[Export to ONNX]
        C --> D[voice_model.onnx]
    end

    subgraph Browser - Next.js Application
        E[Microphone] -->|Web Audio API| F[AudioWorklet / FFT]
        F -->|Mel-Spectrogram Float32Array| G[ONNX Runtime Web WASM]
        D -->|Static Asset| G
        G -->|Logits / Argmax| H[Inference Output String]
        H -->|Action Dispatch| I[Finite State Machine]
        I -->|State Update| J[React DOM / UI Components]
    end
```

### 3. Design Methodology
- **Deterministic UI Navigation:** We utilize a Spatial Navigation approach (commonly used in Smart TVs) rather than native tab-indexing. The screen is mapped as a 2D grid.
- **Decoupled Processing:** Audio capture and preprocessing happen off the main thread using an `AudioWorklet` to prevent UI stuttering.
- **Client-Side Edge Computing:** The ONNX model is loaded into the browser memory once on initialization.

### 4. Key Implementations & Design Patterns
#### A. The Observer Pattern (Audio Stream)
The `AudioWorklet` continuously samples the microphone stream. Every 500ms, it emits an event containing a spectrogram tensor. The ONNX inference service subscribes to this stream, processes it, and emits a prediction event.

#### B. Finite State Machine (Navigation)
A strict state machine guarantees the app never ends up in a "limbo" state. 
```mermaid
stateDiagram-v2
    [*] --> Listening
    Listening --> Processing : Audio Chunk Captured
    Processing --> Navigation_Updated : Keyword Detected (e.g. 'Down')
    Navigation_Updated --> Listening : Update Focus
    Processing --> Listening : No Keyword (Noise)
    Listening --> Paused : 'Stop' Keyword
    Paused --> Listening : Manual Resume
```

#### C. Data Flow details
1. **Raw Audio:** 16kHz PCM data.
2. **Spectrogram:** 40 Mel bands x 101 time frames (1 second sliding window).
3. **Tensor:** Reshaped to `[1, 1, 40, 101]` Float32Array.
4. **Logits:** Array of 6 floats mapping to vocabulary probabilities.
5. **State Update:** `dispatch({ type: 'MOVE_DOWN' })`.
