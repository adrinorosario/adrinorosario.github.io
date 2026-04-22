export const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <p className="font-mono text-sm font-semibold text-ink tracking-widest">
        © {new Date().getFullYear()} ADRINO ROSARIO · BUILT WITH INTENT
      </p>
      <div className="flex items-center gap-6 font-mono text-sm font-semibold text-ink">
        <a href="https://github.com/adrinorosario" target="_blank" rel="noreferrer" className="hover:text-accent-ai transition-colors">
          GH
        </a>
        <a href="https://linkedin.com/in/adrinorosario" target="_blank" rel="noreferrer" className="hover:text-accent-ai transition-colors">
          LI
        </a>
        <a href="mailto:adrinorjames@gmail.com" className="hover:text-accent-ai transition-colors">
          EMAIL
        </a>
      </div>
    </div>
  </footer>
);