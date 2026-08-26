import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';
import { articles } from '@/lib/content';

export default function Home() {
  const featured = articles[0];
  return (
    <main>
      <SiteHeader />
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A student guide to the digital world</p>
          <h1>Make tech work<br />for <em>you.</em></h1>
          <p className="hero-lede">Practical guides on cybersecurity, AI, and everyday computer skills—explained clearly for college students.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/blog">Explore articles <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/about">Meet the author <span aria-hidden="true">→</span></Link></div>
        </div>
        <div className="hero-art" aria-label="A visual dashboard of practical student technology topics">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="art-card art-card-main"><span className="signal">● ● ●</span><strong>STUDENT<br />TECH<br />TOOLKIT</strong><span className="art-year">2026</span></div>
          <div className="art-card art-card-small art-security"><span>SECURE</span><b>2FA</b></div>
          <div className="art-card art-card-small art-ai"><span>LEARN</span><b>AI</b></div>
          <div className="art-note">Simple tech.<br /><strong>Smarter student life.</strong></div>
        </div>
      </section>

      <section className="featured-section">
        <div className="featured-grid shell">
          <div className="featured-visual blue">
            <span className="featured-index">FEATURED / 01</span>
            <div className="lock-mark"><span /><i /></div>
            <strong>STAY<br />SECURE</strong>
          </div>
          <div className="featured-copy">
            <p className="eyebrow"><span /> Featured field note</p>
            <h2>{featured.title}</h2>
            <p>{featured.dek} Learn how passwords, multifactor authentication, phishing awareness, careful connections, and updates work together.</p>
            <Link className="button button-light" href={`/blog/${featured.slug}`}>Read the featured article <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="posts-section shell" id="latest">
        <div className="section-heading"><div><p className="eyebrow"><span /> Start here</p><h2>Latest field notes</h2></div><Link className="text-link" href="/blog">View all articles <span aria-hidden="true">→</span></Link></div>
        <div className="post-grid">
          {articles.map((post) => (
            <article className={`post-card ${post.tone}`} key={post.slug}>
              <div className="post-visual"><span>{post.number}</span><b>{post.category.split(' ')[0]}</b></div>
              <div className="post-body"><p className="post-meta">{post.category} · {post.readTime}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.dek}</p><Link className="card-link" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>Read article <span>↗</span></Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-about">
        <div className="shell home-about-grid">
          <div><p className="eyebrow"><span /> About the author</p><h2>Technology,<br />made human.</h2></div>
          <div><p className="home-about-lead">Tech Made Simple was created by <strong>John Rich G. Longakit</strong>, a BS Information Technology student who wants useful technical knowledge to feel clear, practical, and approachable.</p><p>The blog is written for college students navigating a digital-first academic life.</p><Link className="button button-outline" href="/about">About John Rich <span aria-hidden="true">↗</span></Link></div>
          <div className="about-monogram"><span>JRL</span><small>BSIT / 2026</small></div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
