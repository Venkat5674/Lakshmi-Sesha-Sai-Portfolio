import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { personal } = portfolioData;
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submissionResult?.status === 'error') {
      setSubmissionResult(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setSubmissionResult(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim(),
          message: formState.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || 'Could not record your message right now. Please try email directly.'
        );
      }

      setSubmissionResult({
        status: 'success',
        referenceId: data.id,
        savedPayload: { ...formState },
        message:
          data.message ||
          'Thank you for reaching out. Your inquiry has been received and logged.',
      });
      setFormState({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setSubmissionResult({
        status: 'error',
        message:
          err.message ||
          'Unable to reach the contact endpoint. You can reach me directly by email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const buildMailtoHref = (payload) => {
    const subject = encodeURIComponent(payload?.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      payload
        ? `Hi Lakshmi Sesha Sai,\n\n${payload.message}\n\nBest,\n${payload.name} (${payload.email})`
        : 'Hi Lakshmi Sesha Sai,'
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 lg:py-32 border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="07. Contact"
          title="Have an Idea? Let's Build Something Meaningful."
          subtitle="Whether you're hiring for a Software Developer, Full-Stack MERN, or Java Backend role—or want to collaborate on a thoughtful product—I'd love to hear from you."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="neon-card rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
              <div>
                <p className="font-mono text-xs text-[var(--text-muted)] mb-2">
                  Email Address
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-deep)] dark:hover:text-[var(--accent)] break-all transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" strokeWidth={1.65} />
                    <span>{personal.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent-deep)] dark:text-[var(--accent)]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--text-muted)] mb-2">
                  Location
                </p>
                <p className="inline-flex items-center gap-2 text-sm sm:text-[15px] text-[var(--text-primary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" strokeWidth={1.65} />
                  <span>{personal.location}</span>
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--border-hairline)]">
                <p className="font-mono text-xs text-[var(--text-muted)] mb-3">
                  Verified Profiles
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={personal.socials.linkedin.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 py-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-focal)] min-w-0"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Linkedin className="h-4 w-4 text-[var(--accent)] shrink-0" strokeWidth={1.65} />
                      <span className="truncate">LinkedIn · {personal.socials.linkedin.username}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={personal.socials.github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 py-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-focal)] min-w-0"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Github className="h-4 w-4 text-[var(--accent)] shrink-0" strokeWidth={1.65} />
                      <span className="truncate">GitHub · @{personal.socials.github.username}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={personal.socials.leetcode.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 py-1 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-focal)] min-w-0"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs text-[var(--accent)] shrink-0">LC</span>
                      <span className="truncate">LeetCode · @{personal.socials.leetcode.username}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Functional Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="neon-card lg:col-span-7 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-9"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formState.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Priya Sharma"
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formState.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Software Engineer role / Project collaboration"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formState.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share details about your team, role, or idea..."
                  className="w-full resize-y rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Accessible Status Banner */}
              {submissionResult && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm ${
                    submissionResult.status === 'success'
                      ? 'border-[var(--accent)] bg-[var(--bg-soft)]/70 text-[var(--text-primary)]'
                      : 'border-rose-400/50 bg-rose-500/10 text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submissionResult.status === 'success' ? (
                      <CheckCircle2 className="h-5 w-5 text-[var(--accent-deep)] dark:text-[var(--accent)] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-2">
                      <p className="font-medium">{submissionResult.message}</p>
                      {submissionResult.referenceId && (
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          Reference: {submissionResult.referenceId}
                        </p>
                      )}
                      <a
                        href={buildMailtoHref(submissionResult.savedPayload)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-deep)] dark:text-[var(--accent)] underline underline-offset-4"
                      >
                        Send a direct copy via your email client
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[var(--text-muted)]">
                  Validated &amp; processed via secure server endpoint.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-deep)] dark:bg-[var(--accent)] px-7 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" strokeWidth={1.75} />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
