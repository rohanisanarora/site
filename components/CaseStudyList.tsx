import type { CaseStudy } from "@/lib/content";

export default function CaseStudyList({ studies }: { studies: CaseStudy[] }) {
  if (studies.length === 0) {
    return (
      <p className="max-w-[60ch] font-sans text-base leading-relaxed text-ink-soft">
        case study slot — lives here.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {studies.map((study) => (
        <article key={study.slug}>
          <div className="mb-2 flex flex-wrap gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-full border border-ink-soft px-2.5 py-[3px] font-mono text-[11px] text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="mb-2 font-display text-xl font-normal">{study.title}</h3>
          <p className="mb-3 max-w-[60ch] font-sans text-base leading-relaxed text-ink-soft">
            {study.summary}
          </p>
          <div
            className="prose-sm max-w-[60ch] font-sans text-base leading-relaxed text-ink-soft [&_a]:text-signal-dim [&_p]:mb-3"
            dangerouslySetInnerHTML={{ __html: study.html }}
          />
        </article>
      ))}
    </div>
  );
}
