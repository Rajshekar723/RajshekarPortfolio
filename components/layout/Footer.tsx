export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] py-6 px-6 md:px-10">
      <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-2">
        <span className="text-xs font-mono text-dim">
          © {year} Rajshekar. All rights reserved.
        </span>
        <span className="text-xs font-mono text-dim">
          Next.js · Tailwind · Framer Motion · Vercel
        </span>
      </div>
    </footer>
  );
}
