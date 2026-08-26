import Link from 'next/link';
import { SiteFooter, SiteHeader } from '@/components/site-shell';

export const metadata = {
  title: 'About John Rich — Tech Made Simple',
  description: 'Meet John Rich G. Longakit, the BSIT student behind Tech Made Simple.',
};

const interests = ['Web Development', 'Cybersecurity', 'Computer Systems', 'Networking', 'Artificial Intelligence', 'Software Development'];

export default function AboutPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <main><SiteHeader />
      <section className="about-hero shell">
        <div>
          <p className="eyebrow"><span /> Behind the blog</p>
          <h1>Hi, I’m<br /><em>John Rich.</em></h1>
        </div>
        <div className="author-card" aria-label="Author identity card">
          <img className="author-photo" src={`${basePath}/john-rich.webp`} alt="John Rich G. Longakit in formal attire" />
          <div className="author-details"><strong>John Rich G. Longakit</strong><p>BS Information Technology</p></div>
        </div>
      </section>
      <section className="about-content shell">
        <div className="about-main">
          <p className="lead">I am a Bachelor of Science in Information Technology student who enjoys understanding how digital tools work—and making that knowledge easier to use.</p>
          <h2>Technology should feel useful, not intimidating.</h2>
          <p>I am interested in web development, cybersecurity, computer systems, networking, artificial intelligence, and software development. What connects those interests is problem-solving: finding out why something works, why it fails, and how to explain the solution clearly.</p>
          <p>I created Tech Made Simple for fellow college students. We depend on devices, accounts, and online services every day, but useful advice is often buried in technical language. This blog turns reliable information into practical steps that fit student life.</p>
          <p>The goal is not to make every reader a technology expert. It is to help students make safer decisions, learn new tools responsibly, and solve common computer problems with more confidence.</p>
          <Link className="button button-primary" href="/blog">Read the field notes <span aria-hidden="true">↗</span></Link>
        </div>
        <aside className="interests-panel"><p className="eyebrow"><span /> Current interests</p>{interests.map((interest, index) => <div key={interest}><span>0{index + 1}</span><strong>{interest}</strong></div>)}</aside>
      </section>
      <SiteFooter />
    </main>
  );
}
