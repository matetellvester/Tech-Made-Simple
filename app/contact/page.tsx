import ContactForm from './contact-form';
import { SiteFooter, SiteHeader } from '@/components/site-shell';

export const metadata = {
  title: 'Contact — Tech Made Simple',
  description: 'Leave feedback for Tech Made Simple without publishing private information.',
};

export default function ContactPage() {
  return (
    <main><SiteHeader />
      <section className="contact-layout shell">
        <div className="contact-intro">
          <p className="eyebrow"><span /> Contact / Feedback</p>
          <h1>What should<br />we <em>simplify?</em></h1>
          <p>Share what helped, suggest a future topic, or point out something that could be clearer. Please do not include passwords, student numbers, phone numbers, or other sensitive information.</p>
          <div className="contact-note"><span>01</span><p><strong>Respectful feedback is welcome.</strong><br />This demonstration does not send or save messages.</p></div>
        </div>
        <ContactForm />
      </section>
      <SiteFooter />
    </main>
  );
}
