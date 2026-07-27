"use client";

import { useSite } from "./SiteProvider";

interface TrackSectionProps {
  id: string;
  idx: number;
  tag: string;
  title: string;
  children: React.ReactNode;
}

// Thin client shim whose only job is registering the section's DOM node so
// the header can measure scroll position against it. Content itself (case
// studies, tracks, etc.) is rendered server-side and passed through as
// children.
export default function TrackSection({ id, idx, tag, title, children }: TrackSectionProps) {
  const { registerSection } = useSite();

  return (
    <section
      id={id}
      ref={(el) => registerSection(id, el)}
      className="mx-auto max-w-[900px] border-t border-ink/10 px-[8vw] py-[10vh]"
    >
      <span className="font-mono text-[13px] text-signal-dim">{String(idx).padStart(2, "0")}</span>
      <br />
      <span className="mb-[18px] inline-block rounded-full border border-ink-soft px-2.5 py-[3px] font-mono text-[11px] text-ink-soft">
        {tag}
      </span>
      <h2 className="mb-3.5 mt-1.5 font-display text-[32px] font-normal">{title}</h2>
      {children}
    </section>
  );
}
