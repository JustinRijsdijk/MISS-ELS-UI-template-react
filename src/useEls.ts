import { useSyncExternalStore } from "react";
import type { ThemeState } from "@justinrijsdijk/miss-els-ui-theme-sdk";
import { els } from "./els";

/** The MISS-ELS-UI state; the component renders again on every change. */
export const useEls = (): ThemeState =>
  useSyncExternalStore(
    (onChange) => els.subscribe(onChange),
    () => els.state,
  );
