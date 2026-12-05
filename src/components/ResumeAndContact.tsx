import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { EXPERIENCE, PROFILE } from '../data/portfolioData';

interface ResumeAndContactProps {
  onOpenResume: () => void;
}

export function ResumeAndContact({ onOpenResume }: ResumeAndContactProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Full-Time Engineering Role');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please enter your name, email address, and a short message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${topic} — ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <>
      {/* Resume & Experience Section */}
      <section id="resume" className="border-b border-zinc-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#2563EB]">04. Experience &amp; CV</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Resume
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Inspect my complete curriculum vitae in an interactive print-ready view or export a structured copy.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Open Full Resume
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {EXPERIENCE.map((exp) => (
                  <article key={exp.role} className="py-7 first:pt-6 last:pb-6">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl font-semibold text-zinc-950">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-sm text-zinc-500 tabular-nums whitespace-nowrap shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-zinc-700">
                      <span className="font-medium text-zinc-900">{exp.company}</span>
                      <span aria-hidden="true" className="text-zinc-400">·</span>
                      <span>{exp.location}</span>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#2563EB]">05. Get In Touch</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                Contact Information
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                {PROFILE.availability}. Reach out directly by email or leave a message with project or role context.
              </p>

              <dl className="mt-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500">Email</dt>
                    <dd className="mt-1 font-mono text-sm text-zinc-900 break-all">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="hover:text-[#2563EB] hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500">GitHub</dt>
                    <dd className="mt-1 font-mono text-sm text-zinc-900">
                      {PROFILE.githubUrl.replace('https://', '')}
                    </dd>
                  </div>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <dt className="text-xs font-medium text-zinc-500">LinkedIn</dt>
                    <dd className="mt-1 font-mono text-sm text-zinc-900">
                      {PROFILE.linkedinUrl.replace('https://', '')}
                    </dd>
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-medium text-zinc-500">Location &amp; Timezone</dt>
                  <dd className="mt-1 text-sm text-zinc-900">
                    {PROFILE.location} <span aria-hidden="true" className="mx-1 text-zinc-400">·</span> UTC+5:30
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8">
                {!submitted ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-zinc-900"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Aarav Mehta"
                          className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-zinc-900"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-medium text-zinc-900"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        <option>Full-Time Engineering Role</option>
                        <option>Technical Project Collaboration</option>
                        <option>Architecture &amp; AI Advisory</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-zinc-900"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief note about your team, timeline, or project."
                        className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm font-medium text-rose-700">
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Prepare Message
                      </button>

                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Open in Mail App
                      </a>
                    </div>
                  </form>
                ) : (
                  <div className="py-6">
                    <p className="text-sm font-semibold text-emerald-800">Message Prepared</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-950">
                      Thank you, {name}.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      Because this portfolio is hosted as a static frontend on Vercel without a third-party mail relay, launch your mail client below to send the pre-filled note directly to{' '}
                      <span className="font-mono text-zinc-900">{PROFILE.email}</span>.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Send via Mail Client
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Write Another Note
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} <span aria-hidden="true" className="mx-1.5 text-zinc-400">·</span> {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950"
            >
              LinkedIn
            </a>
            <a href="#about" className="hover:text-zinc-950">
              Back to Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
