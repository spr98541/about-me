import { useState, type FormEvent } from 'react';
import { contact } from '../content';
import { buildMailto, telHref } from '../lib/contact';

function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.location.href = buildMailto(email, name, message);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Your Name</label>
      <input
        id="contact-name"
        name="name"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <label htmlFor="contact-message">Message</label>
      <textarea
        id="contact-message"
        name="message"
        required
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <button type="submit" className="button button-primary">
        Open in My Email App
      </button>
      <p className="form-hint">
        This opens your own email app with the message filled in. Nothing is sent or stored by this site.
      </p>
    </form>
  );
}

export function Contact() {
  const { email, phone, links } = contact;

  if (!email && !phone && links.length === 0) {
    return <p>Contact details will be added here shortly.</p>;
  }

  return (
    <div className="contact">
      <dl className="contact-list">
        {email && (
          <div>
            <dt className="label">Email</dt>
            <dd>
              <a href={`mailto:${email}`}>{email}</a>
            </dd>
          </div>
        )}
        {phone && (
          <div>
            <dt className="label">Phone</dt>
            <dd>
              <a href={telHref(phone)}>{phone}</a>
            </dd>
          </div>
        )}
        {links.map((link) => (
          <div key={link.url}>
            <dt className="label">{link.label}</dt>
            <dd>
              <a href={link.url}>{link.url.replace(/^https?:\/\/(www\.)?/, '')}</a>
            </dd>
          </div>
        ))}
      </dl>
      {email && <ContactForm email={email} />}
    </div>
  );
}
