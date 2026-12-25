import React, { useId, useState } from 'react';
import { useLang } from '../context/LangContext';
import { SITE_COPY } from '../data/content';

export function ContactSection() {
  const { t } = useLang();
  const baseId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copied, setCopied] = useState(false);
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [liveError, setLiveError] = useState('');

  const isEmailValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const errors = {
    name: touched.name && values.name.trim().length === 0 ? t(SITE_COPY.contact.nameError) : '',
    email: touched.email && !isEmailValid(values.email) ? t(SITE_COPY.contact.emailError) : '',
    message: touched.message && values.message.trim().length === 0 ? t(SITE_COPY.contact.messageError) : '',
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === 'name' && values.name.trim().length === 0) setLiveError(t(SITE_COPY.contact.nameError));
    else if (field === 'email' && !isEmailValid(values.email)) setLiveError(t(SITE_COPY.contact.emailError));
    else if (field === 'message' && values.message.trim().length === 0) setLiveError(t(SITE_COPY.contact.messageError));
    else setLiveError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextTouched = { name: true, email: true, message: true };
    setTouched(nextTouched);

    if (values.name.trim().length === 0 || !isEmailValid(values.email) || values.message.trim().length === 0) {
      const firstInvalid = e.currentTarget.querySelector(':invalid, .is-invalid');
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const formData = new FormData();
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('message', values.message.trim());

      const response = await fetch('https://formspree.io/f/xvzjqzlz', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setStatus({ type: 'success', text: t(SITE_COPY.contact.success) });
        setValues({ name: '', email: '', message: '' });
        setTouched({ name: false, email: false, message: false });
      } else {
        const data = await response.json().catch(() => ({}));
        const msg = Array.isArray(data?.errors)
          ? data.errors.map((err) => err.message).join(', ')
          : t(SITE_COPY.contact.error);
        setStatus({ type: 'error', text: msg });
      }
    } catch {
      setStatus({ type: 'error', text: t(SITE_COPY.contact.error) });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_COPY.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_COPY.contact.email}`;
    }
  };

  const handleMessageInput = (e) => {
    const el = e.currentTarget;
    el.style.height = 'auto';
    el.style.height = `${Math.max(46, el.scrollHeight)}px`;
  };

  return (
    <section id="contact" tabIndex={-1} className="contact-band">
      <div className="inner">
        <div className="contact-split-grid">
          <div className="contact-lead-col">
            <span className="exp-label">{t(SITE_COPY.nav.contact)}</span>
            <h2 className="contact-heading">{t(SITE_COPY.contact.heading)}</h2>
          </div>

          <div className="contact-form-panel">
            <div aria-live="polite" className="visually-hidden">
              {liveError}
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-two">
                <div className="field">
                  <label htmlFor={`${baseId}-name`}>{t(SITE_COPY.contact.nameLabel)}</label>
                  <input
                    id={`${baseId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    className={errors.name ? 'is-invalid' : ''}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
                    onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                    onBlur={() => handleBlur('name')}
                  />
                  <span id={`${baseId}-name-err`} className="field-error">
                    {t(SITE_COPY.contact.nameError)}
                  </span>
                </div>

                <div className="field">
                  <label htmlFor={`${baseId}-email`}>{t(SITE_COPY.contact.emailLabel)}</label>
                  <input
                    id={`${baseId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    className={errors.email ? 'is-invalid' : ''}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    onBlur={() => handleBlur('email')}
                  />
                  <span id={`${baseId}-email-err`} className="field-error">
                    {t(SITE_COPY.contact.emailError)}
                  </span>
                </div>
              </div>

              <div className="field">
                <label htmlFor={`${baseId}-msg`}>{t(SITE_COPY.contact.messageLabel)}</label>
                <textarea
                  id={`${baseId}-msg`}
                  name="message"
                  rows={2}
                  required
                  value={values.message}
                  className={errors.message ? 'is-invalid' : ''}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? `${baseId}-msg-err` : undefined}
                  onInput={handleMessageInput}
                  onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                  onBlur={() => handleBlur('message')}
                />
                <span id={`${baseId}-msg-err`} className="field-error">
                  {t(SITE_COPY.contact.messageError)}
                </span>
              </div>

              <div className="contact-actions">
                <button type="submit" className="btn-solid" disabled={submitting}>
                  <span>{submitting ? t(SITE_COPY.contact.sending) : t(SITE_COPY.contact.submit)}</span>
                  <span aria-hidden="true">→</span>
                </button>

                <div className="social-inline">
                  <button type="button" className="text-link" onClick={handleCopyEmail}>
                    {copied ? t(SITE_COPY.contact.copied) : SITE_COPY.contact.email}
                  </button>
                  {SITE_COPY.contact.links.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {item.label} ↗
                    </a>
                  ))}
                </div>
              </div>

              {status && (
                <p
                  role="status"
                  className={`form-status ${status.type === 'error' ? 'form-status--error' : ''}`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
