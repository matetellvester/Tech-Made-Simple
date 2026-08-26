import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Tech Made Simple home">
        <span className="brand-mark">T/</span><span>Tech Made Simple</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/blog">Blog</Link><Link className="nav-cta" href="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand footer-brand" href="/"><span className="brand-mark">T/</span><span>Tech Made Simple</span></Link>
          <p>Simple tech. Smarter student life.</p>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <Link href="/about">About John Rich</Link><Link href="/blog">All articles</Link><Link href="/reflection">Reflection</Link><Link href="/contact">Feedback</Link>
        </div>
        <div className="footer-credit">
          <p>Created by John Rich G. Longakit</p>
          <p>For Purposive Communication · 2026</p>
        </div>
      </div>
    </footer>
  );
}

export function ArticleVisual({ number, word, tone, large = false }: { number: string; word: string; tone: string; large?: boolean }) {
  return (
    <div className={`article-visual ${tone} ${large ? 'article-visual-large' : ''}`} aria-hidden="true">
      <span>{number}</span><b>{word}</b><i>TECH MADE SIMPLE</i>
    </div>
  );
}
