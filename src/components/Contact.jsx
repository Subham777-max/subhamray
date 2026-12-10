import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  PaperPlaneTilt,
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
  CheckCircle,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
} from '@phosphor-icons/react';
import MagneticButton from './MagneticButton';

const SOCIAL_LINKS = [
  {
    Icon: GithubLogo,
    href: 'https://github.com/Subham777-max',
    label: 'GitHub',
    handle: 'github.com/Subham777-max',
  },
  {
    Icon: LinkedinLogo,
    href: 'https://www.linkedin.com/in/subham-ray-174bb9328/',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/subham-ray-174bb9328',
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 35%'],
  });
  const riseY = useTransform(scrollYProgress, [0, 1], [32, 0]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 20) {
      nextErrors.message = 'Please include at least 20 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const payload = {
        name: form.name,
        email: form.email,
        _subject: form.subject,
        message: form.message,
      };

      const response = await fetch('https://formspree.io/f/xzdnrzja', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('subhamray865@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:subhamray865@gmail.com';
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-b border-[#FAF9F5]/[0.08] bg-[#1C1B19] py-20 lg:py-28"
    >
      <motion.div
        style={reduceMotion ? undefined : { y: riseY }}
        className="mx-auto max-w-[1380px] px-6"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <h2 className="font-display mb-4 text-3xl font-bold tracking-[-0.035em] text-[#FAF9F5] sm:text-5xl lg:leading-[1.05]">
                Let&apos;s build something{' '}
                <span className="text-[#D97757]">unforgettable.</span>
              </h2>
              <p className="max-w-[42ch] text-base leading-relaxed text-[#B0AEA5]">
                Available for full-stack engineering roles, AI system builds, and
                technical collaborations. Typical response within 24 hours.
              </p>
            </div>

            <div className="space-y-3 border-t border-[#FAF9F5]/10 pt-6">
              <div className="flex items-center justify-between gap-3 rounded-[6px] border border-[#FAF9F5]/14 bg-[#141413] px-4 py-3.5">
                <a
                  href="mailto:subhamray865@gmail.com"
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#FAF9F5] no-underline hover:text-[#D97757]"
                >
                  <EnvelopeSimple size={18} className="shrink-0 text-[#D97757]" />
                  <span className="truncate">subhamray865@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-[6px] border border-[#FAF9F5]/14 bg-[#1C1B19] px-3 py-1.5 font-mono text-xs text-[#B0AEA5] transition-colors hover:border-[#D97757] hover:text-[#FAF9F5] cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-1 text-[#D97757]"
                      >
                        <Check size={13} weight="bold" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy size={13} />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              {SOCIAL_LINKS.map(({ Icon, href, label, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-[6px] border border-[#FAF9F5]/10 bg-[#141413] px-4 py-3.5 text-sm text-[#FAF9F5] no-underline transition-colors hover:border-[#D97757]/55"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon size={18} className="shrink-0 text-[#B0AEA5]" />
                    <span className="truncate font-mono text-xs text-[#B0AEA5]">
                      {handle}
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 text-[#D97757]" />
                </a>
              ))}

              <div className="flex items-center gap-2.5 px-1 pt-2 font-mono text-xs text-[#87857D]">
                <MapPin size={14} className="shrink-0 text-[#D97757]" />
                <span>West Bengal, India · Remote ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Formspree Form */}
          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 rounded-[12px] border border-[#FAF9F5]/14 bg-[#141413] p-8 text-center">
                <CheckCircle size={44} weight="fill" className="text-[#D97757]" />
                <h3 className="font-display text-2xl font-bold text-[#FAF9F5]">
                  Message received
                </h3>
                <p className="max-w-[34ch] text-sm leading-relaxed text-[#B0AEA5]">
                  Thanks for reaching out. I will review your message and respond within
                  24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="btn-secondary mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="machined-panel space-y-5 rounded-[12px] border border-[#FAF9F5]/14 bg-[#141413] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="cnt-name"
                      className="text-xs font-medium tracking-wide text-[#FAF9F5]"
                    >
                      Name
                    </label>
                    <input
                      id="cnt-name"
                      name="name"
                      type="text"
                      className="input-arch"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange('name')}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#F87171]">{errors.name}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="cnt-email"
                      className="text-xs font-medium tracking-wide text-[#FAF9F5]"
                    >
                      Email
                    </label>
                    <input
                      id="cnt-email"
                      name="email"
                      type="email"
                      className="input-arch"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange('email')}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#F87171]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cnt-subject"
                    className="text-xs font-medium tracking-wide text-[#FAF9F5]"
                  >
                    Subject
                  </label>
                  <input
                    id="cnt-subject"
                    name="subject"
                    type="text"
                    className="input-arch"
                    placeholder="Engineering role, system build, or collaboration"
                    value={form.subject}
                    onChange={handleChange('subject')}
                  />
                  {errors.subject && (
                    <p className="text-xs text-[#F87171]">{errors.subject}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cnt-message"
                    className="text-xs font-medium tracking-wide text-[#FAF9F5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="cnt-message"
                    name="message"
                    rows={5}
                    className="input-arch min-h-[130px] resize-y"
                    placeholder="Share context about the team, technical scope, or timeline..."
                    value={form.message}
                    onChange={handleChange('message')}
                  />
                  {errors.message && (
                    <p className="text-xs text-[#F87171]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary disabled:opacity-70"
                    >
                      <span>{status === 'sending' ? 'Sending...' : 'Send message'}</span>
                      <PaperPlaneTilt size={15} weight="fill" />
                    </button>
                  </MagneticButton>

                  {status === 'error' && (
                    <p className="text-xs text-[#F87171]">
                      Unable to send message right now. Please use direct email instead.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
