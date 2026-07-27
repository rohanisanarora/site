"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import type { Synth } from "tone";

interface SiteContextValue {
  heroKeysRef: React.RefObject<HTMLDivElement | null>;
  registerSection: (id: string, el: HTMLElement | null) => void;
  getSectionEl: (id: string) => HTMLElement | null;
  playNote: (note: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const heroKeysRef = useRef<HTMLDivElement | null>(null);
  const sectionEls = useRef<Record<string, HTMLElement | null>>({});
  const synthRef = useRef<Synth | null>(null);

  // Preload the Tone.js chunk on mount so the first key press doesn't pay a
  // network/module fetch cost inside the click handler — that delay can be
  // long enough for the browser to no longer treat the resulting
  // AudioContext.resume() call as tied to the user gesture.
  useEffect(() => {
    import("tone");
  }, []);

  const registerSection = useCallback((id: string, el: HTMLElement | null) => {
    sectionEls.current[id] = el;
  }, []);

  const getSectionEl = useCallback((id: string) => sectionEls.current[id] ?? null, []);

  const playNote = useCallback((note: string) => {
    void (async () => {
      const Tone = await import("tone");
      if (!synthRef.current) {
        await Tone.start();
        synthRef.current = new Tone.Synth().toDestination();
      }
      synthRef.current.triggerAttackRelease(note, "8n");
    })();
  }, []);

  return (
    <SiteContext.Provider value={{ heroKeysRef, registerSection, getSectionEl, playNote }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
