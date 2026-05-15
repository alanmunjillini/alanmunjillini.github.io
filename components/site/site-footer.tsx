export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 py-8">
      <div className="container flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
        <p>© 2026 Alan Mu. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</p>
        <a className="font-medium transition hover:text-primary" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
