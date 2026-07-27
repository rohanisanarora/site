"use client";

import { useState } from "react";
import { SECTIONS } from "@/lib/sections";
import { useSite } from "./SiteProvider";

// Hero piano keys are real navigation, not a game: first click plays the
// note AND scrolls, with no separate arm/confirm step. No hover state by
// design — feedback is the pressed (played) state only.
export default function Hero() {
  const { playNote, heroKeysRef } = useSite();
  const [pressed, setPressed] = useState<boolean[]>(() => SECTIONS.map(() => false));

  function handlePress(i: number) {
    const section = SECTIONS[i];
    playNote(section.note);
    setPressed((prev) => prev.map((p, idx) => (idx === i ? true : p)));
    setTimeout(() => {
      setPressed((prev) => prev.map((p, idx) => (idx === i ? false : p)));
    }, 150);
    document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="flex min-h-[70vh] flex-col justify-center bg-ink px-[8vw] py-[8vh] text-stone">
      <p className="mb-10 font-mono text-sm tracking-wide text-signal">
        placeholder metric — e.g. £1 in → £4.80 out · avg across n ecom clients
      </p>
      <h1 className="mb-3 font-display text-[clamp(36px,6vw,64px)] font-normal leading-[1.05]">
        i build growth loops.
        <br />
        on weekends, i build songs.
      </h1>
      <div ref={heroKeysRef} className="mt-10 flex max-w-[640px] gap-[3px]">
        {SECTIONS.map((section, i) => (
          <button
            key={section.id}
            type="button"
            onClick={() => handlePress(i)}
            className={`flex h-[110px] flex-1 items-end justify-center rounded-b-md border-none pb-2.5 font-mono text-[11px] transition-transform duration-75 ease-in-out ${
              pressed[i] ? "translate-y-1 bg-signal text-stone" : "bg-stone text-ink"
            }`}
          >
            {section.keyLabel}
          </button>
        ))}
      </div>
    </section>
  );
}
