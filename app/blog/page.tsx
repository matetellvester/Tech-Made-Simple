import Link from 'next/link';
import { ArticleVisual, SiteFooter, SiteHeader } from '@/components/site-shell';
import { articles } from '@/lib/content';

export const metadata = {
  title: 'Blog — Tech Made Simple',
  description: 'Clear, practical guides about online security, responsible AI use, and essential computer skills for students.',
};

export default function BlogPage() {
  return (
    <main><SiteHeader />
      <section className="page-hero shell">
        <p className="eyebrow"><span /> The student tech field guide</p>
        <h1>Ideas you can<br /><em>use today.</em></h1>
        <p>Three original, research-informed guides written for students who want to use technology with more confidence and less confusion.</p>
      </section>
      <section className="article-list shell">
        {articles.map((article) => (
          <article className="article-list-item" key={article.slug}>
            <ArticleVisual number={article.number} word={article.visualWord} tone={article.tone} />
            <div className="article-list-copy">
              <p className="post-meta">{article.category} · {article.readTime}</p>
              <h2><Link href={`/blog/${article.slug}`}>{article.title}</Link></h2>
              <p>{article.dek}</p>
              <Link className="button button-outline" href={`/blog/${article.slug}`}>Read article <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
