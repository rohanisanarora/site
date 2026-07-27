export default function ConnectContent() {
  return (
    <div className="flex max-w-[60ch] flex-col gap-3 font-sans text-base text-ink-soft">
      <p className="leading-relaxed">placeholder contact details, resume link, and socials.</p>
      <a href="mailto:hello@example.com" className="w-fit hover:text-signal-dim">
        hello@example.com — placeholder
      </a>
      <a
        href="https://www.linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit hover:text-signal-dim"
      >
        linkedin — placeholder
      </a>
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit hover:text-signal-dim"
      >
        instagram — placeholder
      </a>
    </div>
  );
}
