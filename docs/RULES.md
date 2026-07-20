# Coding Rules & Implementation Standards
## Voice-to-Action Accessibility Interface

### 1. Core Philosophy: KISS (Keep It Simple, Stupid)
- In a system managing real-time audio and React state simultaneously, complexity is the enemy. 
- **Rule:** Do not introduce third-party libraries for UI components (e.g., MUI, AntD). Build lightweight, custom components in Tailwind to maintain absolute control over the DOM and focus states.
- **Rule:** Ship business logic explicitly. If an audio processing chunk can be written in 20 lines of clear vanilla JS, do not abstract it into a heavy class structure.

### 2. The DRY "Rule of 4"
Premature abstraction leads to tangled codebases, especially in React hooks and Audio context bridging.
- **Rule:** Do NOT abstract a function, hook, or service unless it is repeated **4 or more times** in the codebase. 
- Duplicating logic 2-3 times is acceptable if it keeps the component mental model linear and easy for you and Tracy to debug. 

### 3. SOLID Principles Applied
- **Single Responsibility Principle (SRP):** 
  - A React component should only render UI. 
  - The `AudioWorklet` should only capture sound.
  - The ONNX inference function should only return probabilities. Do not mix them.
- **Dependency Inversion:**
  - The UI state machine should not depend directly on the microphone. It should depend on an abstraction (`VoiceCommandEvent`). This allows us to trigger "voice commands" via keyboard during testing/e2e testing.

### 4. State Management Strictness
- **Banned:** Using `useState` scattered across various components to track whether the microphone is listening or what item is focused.
- **Required:** Use a centralized Context/Reducer or a State Machine (XState) at the root of the app. The app must have a single source of truth for the `focusedNodeId`.

### 5. Performance & Audio Rules
- **No Main Thread Blocking:** The Web Audio Analyser or custom FFT logic MUST run inside an `AudioWorklet` or Web Worker. If the main thread blocks, the Next.js UI freezes, breaking the accessibility promise.
- **Memory Management:** Continuous audio listening creates memory leaks if garbage collection cannot keep up. Re-use typed arrays (`Float32Array`) for audio buffers instead of instantiating new arrays every frame.

### 6. Documentation Standards
- This project utilizes **mkdocs** for internal documentation. 
- All markdown files must be placed in the `/docs` directory.
- Code functions must utilize JSDoc/TSDoc headers describing parameters, return types, and potential exceptions (e.g., Web Audio permission denied).
