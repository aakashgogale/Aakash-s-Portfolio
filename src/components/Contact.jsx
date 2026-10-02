import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/portfolio';
import RevealText from './ui/RevealText';
import Magnetic from './ui/Magnetic';
import { SocialIcon } from './ui/Icons';
import useLocalTime from '../hooks/useLocalTime';
import '../styles/Contact.css';

// Set VITE_WEB3FORMS_KEY (free at web3forms.com) to deliver messages straight to your inbox.
// Without it, the form falls back to opening the visitor's email app, pre-filled.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const EMPTY = { name: '', email: '', project: '' };

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | mailto | error
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(profile.timeZone);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name';
    if (!formData.email.trim()) next.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'That email doesn’t look right';
    if (!formData.project.trim()) next.project = 'Tell me a little about your project';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.botcheck?.checked) return; // honeypot
    if (!validate()) return;

    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Project enquiry from ${formData.name}`);
      const body = encodeURIComponent(`${formData.project}\n\n— ${formData.name} (${formData.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio enquiry from ${formData.name}`,
          from_name: 'Portfolio contact form',
          name: formData.name,
          email: formData.email,
          message: formData.project,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
      setStatus('success');
      setFormData(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const showResult = status === 'success' || status === 'mailto';

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info-col">
          <span className="eyebrow">Contact</span>
          <RevealText className="contact-heading">{"Let's talk."}</RevealText>
          <p className="contact-subtext">
            Have a project in mind or need an extra pair of hands? Tell me about it and I’ll get back to you soon.
          </p>

          <div className="contact-direct">
            <span className="contact-direct-label">Or email me directly</span>
            <div className="contact-email-row">
              <a href={`mailto:${profile.email}`} className="contact-email">{profile.email}</a>
              <button type="button" className="contact-copy" onClick={copyEmail} aria-live="polite">
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="contact-meta-row">
            {profile.available && (
              <span className="contact-availability">
                <span className="contact-availability-dot" aria-hidden="true" />
                Open to new projects
              </span>
            )}
            <span className="contact-local">Local time · {time}</span>
          </div>

          <div className="social-row">
            {profile.socials.map((social) => (
                <Magnetic key={social.name} strength={0.4}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label={`${social.name} profile`}
                  >
                    <SocialIcon name={social.name} className="social-svg-icon" />
                  </a>
                </Magnetic>
            ))}
          </div>
        </div>

        <div className="contact-form-col">
          <div className="contact-card">
            <AnimatePresence mode="wait">
              {showResult ? (
                <motion.div
                  key="result"
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  role="status"
                >
                  <div className="success-icon" aria-hidden="true">✓</div>
                  <h3 className="success-heading">
                    {status === 'success' ? 'Message sent!' : 'Almost there'}
                  </h3>
                  <p className="success-msg">
                    {status === 'success'
                      ? `Thanks for reaching out — ${profile.shortName} will get back to you shortly.`
                      : 'Your email app should have opened with your message ready to send. If it didn’t, email me at the address on the left.'}
                  </p>
                  <button type="button" className="success-reset" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`form-input ${errors.name ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span id="name-error" className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <span id="email-error" className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="project" className="form-label">Your project</label>
                    <textarea
                      id="project"
                      name="project"
                      rows="4"
                      value={formData.project}
                      onChange={handleChange}
                      placeholder="What are you building, and how can I help?"
                      className={`form-textarea ${errors.project ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.project)}
                      aria-describedby={errors.project ? 'project-error' : undefined}
                    />
                    {errors.project && <span id="project-error" className="error-text">{errors.project}</span>}
                  </div>

                  {status === 'error' && (
                    <p className="form-error-banner" role="alert">
                      Something went wrong sending your message. Please try again, or email me directly.
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    className="form-submit-btn"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? (
                      <span className="loader-container">
                        <span className="spinner" />
                        Sending…
                      </span>
                    ) : (
                      'Send message'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
