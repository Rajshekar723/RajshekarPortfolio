export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="font-mono text-cyan">~/</span>
          <span>rajshekar</span>
          <span className="text-white/10">·</span>
          <span>Software Engineer @ Thomson Reuters</span>
        </div>
        <div className="text-xs text-muted font-mono">
          Built with Next.js · Tailwind CSS · Framer Motion · Deployed on Vercel
        </div>
      </div>
    </footer>
  );
}
