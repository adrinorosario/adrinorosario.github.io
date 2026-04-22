export const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <p className="font-mono text-[11px] text-ink-muted tracking-widest">
        © {new Date().getFullYear()} · PORTFOLIO · BUILT WITH INTENT
      </p>
      <div className="flex items-center gap-5 font-mono text-[11px] text-ink-muted">
        <a href="https://github.com/yourname" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
          GH
        </a>
        <a href="https://linkedin.com/in/yourname" target="_blank" rel="noreferrer" className="hover:text-ink transition-colors">
          LI
        </a>
        <a href="mailto:hello@example.com" className="hover:text-ink transition-colors">
          EMAIL
        </a>
      </div>
    </div>
  </footer>
);