'use client';

import { FormEvent, useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label><span>Name</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label><span>Email</span><input name="email" autoComplete="email" type="email" required placeholder="you@example.com" /></label>
      </div>
      <label><span>Message</span><textarea name="message" required rows={7} placeholder="What did you find useful? What should I write about next?" /></label>
      <button className="button button-primary" type="submit">Send feedback <span aria-hidden="true">↗</span></button>
      {sent && <p className="form-success" role="status">Thank you for your feedback! Your message has been noted on this device.</p>}
      <p className="form-note">Demo form only—no message or personal information is stored or transmitted.</p>
    </form>
  );
}
