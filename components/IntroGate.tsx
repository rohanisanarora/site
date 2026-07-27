"use client";

import { useEffect, useRef, useState } from "react";
import { INTRO_SEQUENCE } from "@/lib/sections";
import { useSite } from "./SiteProvider";

// One-time gate that plays before the site is revealed. Not a repeating
// puzzle: correctly playing the ascending sequence unlocks instantly, and
// everyone gets in after 4s regardless of what (if anything) they played.
export default function IntroGate() {
  const { playNote } = useSite();
  const [label, setLabel] = useState("play something");
  const [contentFadeOut, setContentFadeOut] = useState(false);
  const [overlayHidden, setOverlayHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [pressed, setPressed] = useState<boolean[]>(() => INTRO_SEQUENCE.map(() => false));

  const unlockedRef = useRef(false);
  const progressRef = useRef(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const autoUnlock = setTimeout(unlock, 4000);
    return () => {
      clearTimeout(autoUnlock);
      document.body.style.overflow = "";
    };
  }, []);

  function unlock() {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    // Hide the keys/label first, leaving blank navy for a beat so a spammed
    // run of notes has a moment to settle before the site itself appears.
    setContentFadeOut(true);
    setTimeout(() => {
      setOverlayHidden(true);
      document.body.style.overflow = "";
      setTimeout(() => setRemoved(true), 600);
    }, 650);
  }

  function pressKey(index: number, note: string) {
    playNote(note);
    setPressed((prev) => prev.map((p, i) => (i === index ? true : p)));
    setTimeout(() => {
      setPressed((prev) => prev.map((p, i) => (i === index ? false : p)));
    }, 150);

    if (note === INTRO_SEQUENCE[progressRef.current]) {
      progressRef.current += 1;
      if (progressRef.current === INTRO_SEQUENCE.length) {
        setLabel("nice ear");
        setTimeout(unlock, 400);
      }
    } else {
      progressRef.current = note === INTRO_SEQUENCE[0] ? 1 : 0;
    }
  }

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-ink transition-opacity duration-[600ms] ease-in-out ${
        overlayHidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center gap-7 transition-opacity duration-[400ms] ease-in-out ${
          contentFadeOut ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="font-mono text-xs text-stone/55">{label}</p>
        <div className="flex w-[min(70vw,480px)] gap-1">
          {INTRO_SEQUENCE.map((note, i) => (
            <button
              key={note}
              type="button"
              aria-label="play a note"
              onClick={() => pressKey(i, note)}
              className={`h-[130px] flex-1 rounded-b-md border-none transition-transform duration-75 ease-in-out ${
                pressed[i] ? "translate-y-1 bg-signal" : "bg-stone"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
