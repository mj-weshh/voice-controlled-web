import type { NavAction, NavState, VoiceCommand } from "./types";

/**
 * Builds the spatial-navigation reducer for a given grid shape.
 *
 * The reducer is intentionally decoupled from any dataset — it only needs
 * `rowLengths` (item count per row) to clamp movement, so the same FSM
 * logic works for the demo dashboard or any future grid of content.
 */
export function createNavReducer(rowLengths: number[]) {
  return function navReducer(state: NavState, action: NavAction): NavState {
    switch (action.type) {
      case "CLEAR_FLASH":
        return { ...state, flashCommand: null };
      case "CLOSE_MODAL":
        return { ...state, modalOpen: false };
      case "SET_PROCESSING":
        return { ...state, processing: action.processing };
      case "COMMAND":
        return applyCommand(state, action.command, rowLengths);
      default:
        return state;
    }
  };
}

function applyCommand(
  state: NavState,
  command: VoiceCommand,
  rowLengths: number[],
): NavState {
  // Per docs/DESIGN.md 3C: "STOP" always closes an open modal first.
  if (state.modalOpen) {
    return command === "stop" ? { ...state, modalOpen: false } : state;
  }

  // "STOP" is the pause/resume toggle when no modal is open.
  if (command === "stop") {
    return { ...state, listening: !state.listening, flashCommand: null };
  }

  if (!state.listening) return state;

  switch (command) {
    case "up": {
      const focusedRow = clamp(state.focusedRow - 1, 0, rowLengths.length - 1);
      const focusedCol = clamp(state.focusedCol, 0, rowLengths[focusedRow] - 1);
      return { ...state, focusedRow, focusedCol, flashCommand: "up" };
    }
    case "down": {
      const focusedRow = clamp(state.focusedRow + 1, 0, rowLengths.length - 1);
      const focusedCol = clamp(state.focusedCol, 0, rowLengths[focusedRow] - 1);
      return { ...state, focusedRow, focusedCol, flashCommand: "down" };
    }
    case "left": {
      const focusedCol = clamp(state.focusedCol - 1, 0, rowLengths[state.focusedRow] - 1);
      return { ...state, focusedCol, flashCommand: "left" };
    }
    case "right": {
      const focusedCol = clamp(
        state.focusedCol + 1,
        0,
        rowLengths[state.focusedRow] - 1,
      );
      return { ...state, focusedCol, flashCommand: "right" };
    }
    case "go":
      return { ...state, modalOpen: true, flashCommand: "go" };
    default:
      return state;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
