'use client';

import { useState } from 'react';
import { LANES } from '@/lib/lanes';
import { SITE } from '@/lib/site';

// Contact form, submitted to Netlify Forms (no backend). It is a real form so
// it still works without JS; with JS it posts in the background and shows a
// thank-you inline. Netlify registers the form from public/__forms.html, so
// the field names here must match that file. A honeypot field catches bots.
type State = 'idle' | 'sending' | 'done' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    setState('sending');
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      setState('done');
    } catch {
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="form-success" role="status">
        <h2 className="success-h">It&apos;s in the mail.</h2>
        <p className="success-p">
          Delivery times vary near the event horizon. Here on Earth,{' '}
          {SITE.principal.split(' ')[0]} will get back to you, usually within a
          day. If it&apos;s urgent, email{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="contact-form"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hp" aria-hidden="true">
        <label>
          Leave this empty:{' '}
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="form-row">
        <div className="field">
          <label className="flabel" htmlFor="name">
            Name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label className="flabel" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="field">
        <label className="flabel" htmlFor="where">
          What do you need help with?{' '}
          <span className="optional">Optional</span>
        </label>
        <select id="where" name="where" defaultValue="">
          <option value="">Choose one</option>
          {LANES.map((l) => (
            <option key={l.slug} value={l.title}>
              {l.title}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div className="field">
        <label className="flabel" htmlFor="message">
          Tell us a bit about it
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="What you're working on, where it's stuck, and any timing we should know about."
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-solid"
          disabled={state === 'sending'}
        >
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>

      {state === 'error' && (
        <p className="form-error" role="alert">
          Sorry, that didn&apos;t go through. Please email{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
        </p>
      )}
    </form>
  );
}
