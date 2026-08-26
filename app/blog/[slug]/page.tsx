import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleVisual, SiteFooter, SiteHeader } from '@/components/site-shell';
import { articles, getArticle } from '@/lib/content';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: `${article.title} — Tech Made Simple`,
    description: article.dek,
    openGraph: { title: article.title, description: article.dek, images: [] },
    twitter: { title: article.title, description: article.dek, images: [] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const currentIndex = articles.findIndex((item) => item.slug === article.slug);
  const next = articles[(currentIndex + 1) % articles.length];

  return (
    <main><SiteHeader />
      <article className="article-page">
        <header className="article-header shell">
          <div className="article-heading">
            <p className="eyebrow"><span /> {article.category} · {article.readTime}</p>
            <h1>{article.title}</h1>
            <p>{article.dek}</p>
            <div className="byline"><span className="mini-avatar">JRL</span><div><strong>John Rich G. Longakit</strong><small>BS Information Technology · Published 2026</small></div></div>
          </div>
          <ArticleVisual number={article.number} word={article.visualWord} tone={article.tone} large />
        </header>

        <div className="article-layout shell">
          <aside className="article-rail">
            <p>In this guide</p>
            {article.sections.map((section) => <a key={section.heading} href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{section.heading}</a>)}
            <a href="#references">References</a>
          </aside>
          <div className="article-content">
            <div className="article-intro">{article.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            {article.sections.map((section) => (
              <section key={section.heading} id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.code && <div className="example-box">{section.code.map((line) => <code key={line}>{line}</code>)}</div>}
                {section.table && <div className="shortcut-table" role="table" aria-label="Useful keyboard shortcuts">{section.table.map((row) => <div role="row" key={row.shortcut}><kbd role="cell">{row.shortcut}</kbd><span role="cell">{row.purpose}</span></div>)}</div>}
              </section>
            ))}
            <section className="conclusion"><p className="eyebrow"><span /> Final takeaway</p>{article.conclusion.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
            <section className="references" id="references"><h2>References</h2><p>These credible sources were used to verify the ideas in this original article.</p><ol>{article.references.map((reference) => <li key={reference.href}><a href={reference.href} target="_blank" rel="noreferrer">{reference.label} <span aria-hidden="true">↗</span></a></li>)}</ol></section>
          </div>
        </div>
      </article>
      <section className="next-article shell"><p className="eyebrow"><span /> Continue reading</p><Link href={`/blog/${next.slug}`}><span>{next.category}</span><strong>{next.title}</strong><i aria-hidden="true">→</i></Link></section>
      <SiteFooter />
    </main>
  );
}
