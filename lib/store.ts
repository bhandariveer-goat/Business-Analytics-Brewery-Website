"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny localStorage-backed store. Mock only: nothing leaves the browser.
 *
 * The server always renders `initial`; the browser switches to the saved value
 * right after hydration, which useSyncExternalStore handles without a mismatch.
 */
export function createStore<T>(key: string, initial: T) {
  let state = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  function load() {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = { ...initial, ...JSON.parse(raw) };
    } catch {
      state = initial;
    }
  }

  function emit() {
    listeners.forEach((l) => l());
  }

  function get() {
    load();
    return state;
  }

  function set(next: T | ((prev: T) => T)) {
    load();
    state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage full or blocked: keep the in-memory state.
    }
    emit();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      loaded = false;
      load();
      emit();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useStore() {
    return useSyncExternalStore(subscribe, get, () => initial);
  }

  return { get, set, subscribe, useStore, initial };
}

const noop = () => () => {};

/** True after hydration. Use it to avoid flashing server defaults for saved data. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
}

let pageNow: number | null = null;
const readNow = () => (pageNow ??= Date.now());

/**
 * The time this page was loaded, in the browser only (0 on the server).
 * Keeps clock reads out of the prerender, which Cache Components requires.
 */
export function useNow() {
  return useSyncExternalStore(noop, readNow, () => 0);
}
