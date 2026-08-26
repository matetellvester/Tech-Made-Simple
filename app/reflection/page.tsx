import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';

export const metadata = {
  title: 'Project Reflection — Tech Made Simple',
  description: 'John Rich G. Longakit reflects on the audience, communication, design, and lessons behind Tech Made Simple.',
};

const reflections = [
  ['Why I chose this topic', 'Technology is part of nearly every college task, yet many useful lessons are explained with too much jargon. I chose practical student technology because it connects my BSIT interests with problems my classmates experience: protecting accounts, using AI responsibly, and managing everyday computer work.'],
  ['Audience and communication', 'My intended audience is college students who use technology daily but may not have a technical background. I used plain language, familiar school situations, short sections, numbered steps, and concrete examples. Each article begins with a student problem and ends with actions the reader can apply immediately.'],
  ['Design choices', 'I used a limited navy, blue, and warm white palette to create a consistent visual identity. Large headings give every page a clear purpose, while cards, generous spacing, and readable line lengths make the content easier to scan. The layout changes from columns to stacked sections on smaller screens.'],
  ['What I learned', 'Creating the blog showed me that web design and communication are inseparable. A useful message needs clear structure, accurate sources, working navigation, and a visual system that guides the reader. Writing for a real audience also required me to remove unnecessary technical terms.'],
  ['Challenges and solutions', 'The biggest challenge was balancing enough detail with simple explanations. I solved it by focusing each section on one idea, using examples instead of long definitions, and checking claims against credible sources. I also reused one design system across every page so the site feels connected.'],
];

export default function ReflectionPage() {
  return (
    <main><SiteHeader />
      <section className="reflection-hero shell"><p className="eyebrow"><span /> Project reflection</p><h1>Designing with<br /><em>purpose.</em></h1><p>A short reflection on how Tech Made Simple brings together technology, research, and audience-centered communication.</p></section>
      <section className="reflection-list shell">
        {reflections.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><div><h2>{title}</h2><p>{body}</p></div></article>)}
        <div className="reflection-cta"><p>Continue exploring the finished work.</p><Link className="button button-primary" href="/blog">Read all three articles <span>↗</span></Link></div>
      </section>
      <SiteFooter />
    </main>
  );
}
