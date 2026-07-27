// Single source of truth for the five track-listing sections: the numbered
// section itself, the piano key that navigates to it (hero + header-mini),
// and the label the waveform header shows while scrolling through it.
export interface SectionMeta {
  idx: number;
  id: string;
  tag: string;
  h2: string;
  waveLabel: string;
  note: string;
  keyLabel: string;
}

export const SECTIONS: SectionMeta[] = [
  { idx: 1, id: "overview", tag: "overview", h2: "who i am", waveLabel: "overview", note: "C4", keyLabel: "overview" },
  { idx: 2, id: "growth", tag: "growth", h2: "the funnel rebuild", waveLabel: "the funnel rebuild", note: "D4", keyLabel: "growth" },
  { idx: 3, id: "product", tag: "product", h2: "zero to first 100 users", waveLabel: "zero to first 100 users", note: "E4", keyLabel: "product" },
  { idx: 4, id: "music", tag: "music", h2: "b-side", waveLabel: "b-side", note: "G4", keyLabel: "music" },
  { idx: 5, id: "connect", tag: "connect", h2: "outro", waveLabel: "outro", note: "A4", keyLabel: "contact" },
];

// intro gate's unlock sequence — same five notes, played left to right.
export const INTRO_SEQUENCE = SECTIONS.map((s) => s.note);
