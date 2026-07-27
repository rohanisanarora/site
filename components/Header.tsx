"use client";

import { useEffect, useRef, useState } from "react";
import { hexToRgba } from "@/lib/color";
import { SECTIONS } from "@/lib/sections";
import { colors } from "@/theme/tokens";
import { useSite } from "./SiteProvider";

const BAR_COUNT = 80;
const VIEW_WIDTH = 800;
const BAR_WIDTH = VIEW_WIDTH / BAR_COUNT;

// Deterministic bar heights (no Math.random) so server- and client-rendered
// markup match exactly and React doesn't flag a hydration mismatch. Rounded
// to 2 decimals because Math.sin can differ in its last few bits between
// server (Node) and client (browser) engines, which is enough on its own to
// trip up hydration diffing at full float precision.
const BAR_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) => {
  const raw = 4 + Math.abs(Math.sin(i * 0.4)) * 20 + Math.abs(Math.sin(i * 1.3)) * 4;
  return Math.round(raw * 100) / 100;
});

const UNFILLED_FILL = hexToRgba(colors["text-secondary-on-dark"], 0.3);

// Sticky header: the top row (waveform + label) never changes. The second
// row of compact nav keys grows in only once the HERO'S KEYS ROW specifically
// has scrolled out from under the top row — not just "the hero section" —
// so the timing tracks the thing the user actually loses access to.
export default function Header() {
  const { heroKeysRef, getSectionEl, playNote } = useSite();
  const topRowRef = useRef<HTMLDivElement>(null);
  const tickingRef = useRef(false);

  const [filledCount, setFilledCount] = useState(0);
  const [activeIdx, setActiveIdx] = useState(1);
  const [keysVisible, setKeysVisible] = useState(false);
  const [pressed, setPressed] = useState<boolean[]>(() => SECTIONS.map(() => false));

  useEffect(() => {
    function computeScroll() {
      tickingRef.current = false;

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setFilledCount(Math.floor(pct * BAR_COUNT));

      const topRowHeight = topRowRef.current?.offsetHeight ?? 0;

      let current = SECTIONS[0];
      for (const section of SECTIONS) {
        const el = getSectionEl(section.id);
        if (el && el.getBoundingClientRect().top <= topRowHeight + 40) {
          current = section;
        }
      }
      setActiveIdx(current.idx);

      const keysEl = heroKeysRef.current;
      setKeysVisible(keysEl ? keysEl.getBoundingClientRect().bottom <= topRowHeight : false);
    }

    function onScroll() {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(computeScroll);
      }
    }

    computeScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [getSectionEl, heroKeysRef]);

  function handlePress(i: number) {
    const section = SECTIONS[i];
    playNote(section.note);
    setPressed((prev) => prev.map((p, idx) => (idx === i ? true : p)));
    setTimeout(() => {
      setPressed((prev) => prev.map((p, idx) => (idx === i ? false : p)));
    }, 150);
    document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
  }

  const activeSection = SECTIONS[activeIdx - 1];
  const label = `${String(activeSection.idx).padStart(2, "0")} · ${activeSection.waveLabel}`;

  return (
    <div className="sticky top-0 z-50 bg-ink px-6 py-2.5">
      <div ref={topRowRef} className="flex items-center gap-4">
        <svg viewBox={`0 0 ${VIEW_WIDTH} 28`} className="block h-7 flex-1">
          {BAR_HEIGHTS.map((h, i) => (
            <rect
              key={i}
              x={i * BAR_WIDTH + 1}
              y={14 - h / 2}
              width={BAR_WIDTH - 2}
              height={h}
              rx={1}
              fill={i < filledCount ? colors.signal : UNFILLED_FILL}
            />
          ))}
        </svg>
        <span className="w-[180px] flex-none overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[11px] text-text-secondary-on-dark">
          {label}
        </span>
      </div>

      <div
        className={`flex gap-[3px] overflow-hidden transition-[max-height,opacity,margin-top] duration-300 ease-in-out ${
          keysVisible ? "mt-2 max-h-9 opacity-100" : "mt-0 max-h-0 opacity-0"
        }`}
      >
        {SECTIONS.map((section, i) => (
          <button
            key={section.id}
            type="button"
            onClick={() => handlePress(i)}
            className={`flex h-7 flex-1 items-end justify-center rounded-b border-none pb-1 font-mono text-[9px] transition-transform duration-75 ease-in-out ${
              pressed[i] ? "translate-y-[3px] bg-signal text-stone" : "bg-stone text-ink"
            }`}
          >
            {section.keyLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
