# Comprehensive Project Plan
## Voice-Controlled Web (Voice-to-Action Accessibility Interface)

This document outlines the detailed, phased execution strategy for the `voice-controlled-web` project. It divides the technical workload between Waweru and Tracy, ensuring parallel development of the machine learning pipeline and the frontend application before converging for integration.

---

## 📌 Phase 1: Project Initiation & Architecture Setup (Week 1)
**Objective:** Establish the foundational repositories, development environments, and baseline architectural patterns.

### 🔹 Waweru's Tasks (Architecture & Data Strategy)
- [ ] **Repository Setup:** Initialize the Next.js monorepo (`voice-controlled-web`) and a separate Python directory for the ML pipeline.
- [ ] **Database & Telemetry:** Provision the Supabase instance. Execute `001_initial_schema.sql` to set up user preferences and telemetry logging tables.
- [ ] **Data Acquisition:** Download and organize the Google Speech Commands dataset. Isolate the target vocabulary: `["up", "down", "left", "right", "go", "stop"]`.
- [ ] **CI/CD Pipeline:** Configure GitHub Actions for Next.js linting/building and automated Python unit tests for the ML data loaders.

### 🔹 Tracy's Tasks (Frontend Foundation)
- [ ] **Next.js Boilerplate:** Scaffold the Next.js 14 application with TypeScript and Tailwind CSS.
- [ ] **State Machine Blueprint:** Design the initial Finite State Machine (FSM) using XState or a rigid React Context/Reducer for global UI state tracking.
- [ ] **Documentation Site:** Initialize MkDocs in the `/docs` folder and integrate the existing `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `SCHEMA.md`, and `RULES.md`.
- [ ] **Design System:** Implement the base CSS variables in Tailwind (Deep Slate backgrounds, Neon Cyan focus rings) adhering strictly to WCAG 2.1 AAA contrast ratios.

---

## 📌 Phase 2: Offline ML Pipeline & Model Training (Weeks 2-4)
**Objective:** Build, train, and optimize the Convolutional Neural Network (CNN) to classify the 6 command words with high accuracy.

### 🔹 Waweru's Tasks (Lead: Machine Learning)
- [ ] **Audio Preprocessing:** Write Python scripts to convert raw `.wav` files into Mel-Spectrograms (40 Mel bands, 101 time steps).
- [ ] **Data Augmentation:** Implement pipeline strategies to inject background noise, pitch shifting, and time stretching to ensure temporal generalization and robustness against environmental audio shifts.
- [ ] **Model Architecture:** Design a lightweight PyTorch CNN (e.g., modified ResNet) optimized for 2D spectrogram input.
- [ ] **Training & Evaluation:** Train the model, focusing heavily on optimizing the F1 score for the specific 6-word vocabulary to minimize false positives.
- [ ] **ONNX Export:** Export the trained PyTorch model to `voice_model.onnx`. Use Netron to verify the graph architecture and tensor input shapes (`1x1x40x101`).

### 🔹 Tracy's Tasks (Lead: Audio Capture & Web APIs)
- [ ] **Web Audio API Setup:** Implement the `AudioContext` and request microphone permissions gracefully.
- [ ] **AudioWorklet Implementation:** Write the `AudioWorkletProcessor` to capture raw PCM audio off the main UI thread, preventing React rendering stutters.
- [ ] **JavaScript FFT / Spectrograms:** Implement the client-side Fast Fourier Transform (FFT) logic to convert the PCM audio chunks into 2D `Float32Array` Mel-Spectrograms matching Waweru's PyTorch tensor shapes.
- [ ] **Sliding Window Logic:** Implement a 1-second sliding window buffer that emits an event every 500ms containing the latest spectrogram array.

---

## 📌 Phase 3: The Integration Bridge (Weeks 5-6)
**Objective:** Merge the exported ML model with the Next.js frontend and establish the continuous listening loop.

### 🔹 Waweru's Tasks (Inference Optimization)
- [ ] **ONNX Web Assembly:** Integrate `onnxruntime-web` into the Next.js project. Resolve Webpack/WASM static file pathing issues in the `public/` directory.
- [ ] **Inference Service:** Write the TypeScript wrapper (`predictCommand`) that takes Tracy's `Float32Array` spectrogram, feeds it to the ONNX session, and applies Argmax to return the predicted string.
- [ ] **Latency Profiling:** Profile the WebAssembly execution time to ensure inference remains under the 50ms constraint.

### 🔹 Tracy's Tasks (State & UI Hookup)
- [ ] **The Observer Pattern:** Connect the `AudioWorklet` spectrogram emitter to Waweru's `predictCommand` service.
- [ ] **FSM Integration:** Map the output strings ("up", "down", "go") directly to the XState/Reducer actions. Ensure the UI's `focusedNodeId` updates instantly.
- [ ] **Keyboard Fallback:** Ensure the exact same state machine can be driven by keyboard arrow keys for rapid E2E testing without a microphone.

---

## 📌 Phase 4: UI/UX Refinement & Accessibility Features (Weeks 7-8)
**Objective:** Build out the demo interface and polish the voice-specific visual feedback mechanisms.

### 🔹 Shared Tasks (Waweru & Tracy)
- [ ] **Demo UI Construction:** Build a "Smart TV" style dashboard with a 2D CSS grid layout, carousels, and nested lists to demonstrate spatial navigation.

### 🔹 Waweru's Tasks (Backend & Telemetry)
- [ ] **Telemetry Hookup:** Connect the frontend inference outcomes to the Supabase backend. Log edge cases or misclassifications (if the user has opted in).
- [ ] **Dynamic Thresholding:** Implement logic to adjust the model's confidence threshold on the fly (e.g., ignoring predictions below 75% confidence to reduce noise).

### 🔹 Tracy's Tasks (Visual Feedback)
- [ ] **The "Vocal Cursor":** Finalize the persistent, high-contrast focus rings and pulsing animations for the active element.
- [ ] **Global Status HUD:** Build the bottom-center persistent UI indicating the microphone state (Listening, Processing, Action Recognized, Paused).
- [ ] **Spatial Acknowledgment:** Implement the "button depress" and ripple scale animations for when the "Go" command is triggered.

---

## 📌 Phase 5: QA, Testing, & Deployment (Weeks 9-10)
**Objective:** Ensure rock-solid stability, test against edge cases, and deploy the application.

### 🔹 Waweru's Tasks
- [ ] **Environmental Testing:** Test the ML model accuracy in noisy environments (fans, background chatter). Retrain with heavier augmentation if false positives exceed 1%.
- [ ] **Performance Auditing:** Verify there are no memory leaks from the continuous audio array allocations in the browser.

### 🔹 Tracy's Tasks
- [ ] **E2E Testing:** Write Cypress or Playwright tests simulating the FSM state changes to guarantee deterministic navigation.
- [ ] **Deployment:** Deploy the Next.js application to Vercel. Ensure all security headers, particularly regarding Microphone permissions (`Permissions-Policy: microphone=()`), are correctly configured.

### 🔹 Shared Tasks
- [ ] **Beta Testing:** Conduct usability sessions. Ensure users can navigate deeply nested routes without utilizing a mouse or keyboard.
- [ ] **Project Retrospective:** Review codebase against the DRY "Rule of 4" and SOLID principles established in `RULES.md`. Refactor as necessary before final v1.0 release.
