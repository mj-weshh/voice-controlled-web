"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { createNavReducer } from "./nav-reducer";
import { initialNavState, type NavState, type VoiceCommand } from "./types";

interface NavContextValue {
  state: NavState;
  dispatchCommand: (command: VoiceCommand) => void;
  closeModal: () => void;
  setProcessing: (processing: boolean) => void;
}

const NavContext = createContext<NavContextValue | null>(null);

interface NavProviderProps {
  /** Item count per row — the only shape the FSM needs from the dataset. */
  rowLengths: number[];
  children: ReactNode;
}

/**
 * Single source of truth for `focusedNodeId` (as `focusedRow`/`focusedCol`)
 * per docs/RULES.md §4. Any input source — keyboard today, the ONNX voice
 * pipeline in Phase 3 — drives navigation exclusively through
 * `dispatchCommand`, never by touching DOM focus directly.
 */
export function NavProvider({ rowLengths, children }: NavProviderProps) {
  const reducer = useMemo(() => createNavReducer(rowLengths), [rowLengths]);
  const [state, dispatch] = useReducer(reducer, initialNavState);

  // HUD flashes the recognized command for 800ms, per docs/DESIGN.md 3B,
  // then the FSM returns to its resting "Listening" display.
  useEffect(() => {
    if (!state.flashCommand) return;
    const timer = setTimeout(() => dispatch({ type: "CLEAR_FLASH" }), 800);
    return () => clearTimeout(timer);
  }, [state.flashCommand]);

  const dispatchCommand = useCallback(
    (command: VoiceCommand) => dispatch({ type: "COMMAND", command }),
    [],
  );
  const closeModal = useCallback(() => dispatch({ type: "CLOSE_MODAL" }), []);
  const setProcessing = useCallback(
    (processing: boolean) => dispatch({ type: "SET_PROCESSING", processing }),
    [],
  );

  const value = useMemo(
    () => ({ state, dispatchCommand, closeModal, setProcessing }),
    [state, dispatchCommand, closeModal, setProcessing],
  );

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNav() {
  const ctx = useContext(NavContext);
  if (!ctx) throw new Error("useNav must be used within a NavProvider");
  return ctx;
}
