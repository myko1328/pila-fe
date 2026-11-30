"use client";

import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  useContext,
  useReducer,
} from "react";

import { createInitialDemoState, type DemoAction, demoStateReducer } from "./store";
import type { DemoState } from "./types";

type DemoStore = {
  dispatch: Dispatch<DemoAction>;
  state: DemoState;
};

const DemoStateContext = createContext<DemoStore | null>(null);

export function DemoStateProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(demoStateReducer, undefined, createInitialDemoState);

  return (
    <DemoStateContext.Provider value={{ dispatch, state }}>{children}</DemoStateContext.Provider>
  );
}

export function useDemoState(): DemoStore {
  const store = useContext(DemoStateContext);

  if (!store) {
    throw new Error("useDemoState must be used inside DemoStateProvider");
  }

  return store;
}
