import type { Track } from "@/lib/content";

export default function MusicSection({ tracks }: { tracks: Track[] }) {
  return (
    <>
      <p className="mb-6 max-w-[60ch] font-sans text-base leading-relaxed text-ink-soft">
        originals, covers, and videos live here — positioned as the secondary act, on purpose.
      </p>
      <div className="flex max-w-[60ch] flex-col divide-y divide-ink/10">
        {tracks.map((track, i) => (
          <a
            key={track.title}
            href={track.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 py-3"
          >
            <span className="w-6 font-mono text-sm text-signal-dim">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 font-sans text-ink group-hover:text-signal-dim">
              {track.title}
            </span>
            <span className="font-mono text-xs uppercase text-ink-soft">{track.genre}</span>
          </a>
        ))}
      </div>
    </>
  );
}
