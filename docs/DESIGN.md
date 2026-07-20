# Design System & UI/UX Guidelines
## Voice-to-Action Accessibility Interface

### 1. Design System Goals (Anti-AI Slop)
Generic, auto-generated UI (AI slop) relies on ubiquitous components (light gray backgrounds, generic sans-serif, standard blue buttons) with no regard for specific interaction models. 
Our design system is built **exclusively for voice and high-visibility**. Standard web hover states are irrelevant. The primary interaction metric is the **Focus State**.

### 2. Visual Identity & Accessibility First
- **High Contrast:** Target WCAG 2.1 AAA compliance (Contrast ratio > 7:1 for text, > 3:1 for non-text UI components).
- **Oversized Interaction Targets:** Though navigated by voice, visual confirmation requires large targets. Minimum target visual footprint: `48px` by `48px`.

### 3. Voice-Specific UI/UX Components
#### A. The "Vocal Cursor" (Active Focus)
Unlike standard thin blue outlines, the active focused element must dominate the user's attention.
- **Style:** `outline: 4px solid var(--color-accent-primary); outline-offset: 4px; border-radius: 8px; box-shadow: 0 0 12px var(--color-accent-primary);`
- **Animation:** A subtle pulsating background or border to indicate "You are here".

#### B. The Global Status HUD
A persistent, floating UI component (preferably bottom-center) that visualizes system state.
- **Listening State:** Smooth, rhythmic waveform animation (Green/Cyan).
- **Processing State:** Fast spinner or pulsing dot (Yellow).
- **Action Recognized:** Flashes the recognized word (e.g., **"DOWN"**) for 800ms before returning to listening state.
- **Paused:** Solid red microphone icon with a strikethrough.

#### C. Spatial Acknowledgment Toasts
When an action is taken ("Go"), the button should physically depress (scale: 0.95) and emit a ripple effect to simulate the physical tactile feedback the user is missing.

### 4. Typography & Color Palette
- **Typeface:** Inter or Atkinson Hyperlegible (specifically designed for distinct character recognition).
- **Base Background:** Deep Slate (`#0f172a`) - Dark mode reduces eye strain for users who cannot easily adjust screen brightness.
- **Surface Color:** Slate (`#1e293b`).
- **Accent/Focus:** Neon Cyan (`#22d3ee`) - Maximum contrast against dark backgrounds.
- **Text:** Off-white (`#f8fafc`).

### 5. Layout Rules (The Grid)
To make directional commands ("left", "right") logical, the UI must strictly adhere to a 2D CSS Grid. 
- Avoid masonry layouts. 
- Avoid deeply nested off-canvas menus unless explicitly triggered.
- If a user says "right", the spatial focus must visibly move strictly to the right. Diagonal spatial jumps are prohibited.
