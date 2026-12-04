import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Mail,
  Download,
  Copy,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICES } from '../data/content';

interface QuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

const TIMELINE_OPTIONS = [
  'Immediate (2–4 Weeks)',
  '1–3 Months',
  '3–6 Months',
  'Ongoing Partnership',
];

const STAGE_OPTIONS = [
  'New Concept / Discovery',
  'UI/UX Design & Prototype',
  'Full-Stack Development',
  'Scale / Cloud Modernization',
];

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  initialService = '',
  onClose,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : []
  );
  const [projectStage, setProjectStage] = useState(STAGE_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices([initialService]);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
    if (error) setError('');
  };

  const buildBriefText = (refId: string) =>
    [
      `PIXORAPEAK PRIVATE LIMITED — PROJECT QUOTE BRIEF`,
      `Reference ID: ${refId}`,
      `Date: ${new Date().toLocaleString()}`,
      `--------------------------------------------------`,
      `Contact Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || 'Not specified'}`,
      `Project Stage: ${projectStage}`,
      `Target Timeline: ${timeline}`,
      `Selected Services: ${selectedServices.join(', ')}`,
      ``,
      `Project Overview:`,
      notes,
    ].join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setError('Please select at least one service capability.');
      return;
    }
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!notes.trim() || notes.trim().length < 10) {
      setError('Please provide a brief project summary (at least 10 characters).');
      return;
    }

    setError('');
    const refId = `PIX-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(refId);
  };

  const handleDownloadBrief = () => {
    if (!submittedRef) return;
    const blob = new Blob([buildBriefText(submittedRef)], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${submittedRef}-PIXORAPEAK-Brief.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedRef));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSelectedServices([]);
    setName('');
    setEmail('');
    setCompany('');
    setNotes('');
    setError('');
  };

  const mailtoLink = submittedRef
    ? `mailto:${COMPANY_CONFIG.email}?subject=${encodeURIComponent(
        `Quote Request [${submittedRef}] — ${name}`
      )}&body=${encodeURIComponent(buildBriefText(submittedRef))}`
    : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1B18]/75 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-xl border border-[#23211D]/20 bg-[#F7F3EC] text-[#23211D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#23211D]/12 bg-[#23211D] px-6 py-4 text-[#F7F3EC]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5965E]">
              Project Scoping &amp; Estimate
            </p>
            <h2 id="quote-modal-title" className="text-xl font-semibold">
              Request a Project Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2E2B26] text-[#F7F3EC] hover:bg-[#B88A5A] hover:text-[#1D1B18] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto p-6 sm:p-7">
          {submittedRef ? (
            <div className="space-y-5">
              <div className="rounded-xl border border-[#2D6A4F] bg-[#1B4332] p-5 text-[#ECFDF5]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#74C69D] mt-0.5" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#40916C] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                        Quote Brief Prepared
                      </span>
                      <span className="font-mono text-xs text-[#B7E4C7]">
                        Ref: {submittedRef}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">
                      Thank you, <strong>{name}</strong>. Your scope for{' '}
                      <strong>{selectedServices.join(', ')}</strong> ({timeline})
                      is ready to dispatch to {COMPANY_CONFIG.name}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#23211D]/12 bg-[#EFE9DF] p-4 text-xs font-mono whitespace-pre-wrap text-[#23211D]">
                {buildBriefText(submittedRef)}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={mailtoLink}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#23211D] px-4 py-2.5 text-xs font-semibold text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadBrief}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#23211D]/20 bg-[#EFE9DF] px-4 py-2.5 text-xs font-semibold text-[#23211D] hover:bg-[#E4DDD1] transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download Brief (.txt)
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#23211D]/20 bg-[#EFE9DF] px-4 py-2.5 text-xs font-semibold text-[#23211D] hover:bg-[#E4DDD1] transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-[#A67B48] hover:underline"
                >
                  Create Another Quote
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Step 1: Select Services */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]">
                  1. Select Required Services{' '}
                  <span className="text-[#A67B48]">*</span>
                </label>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SERVICES.map((s) => {
                    const selected = selectedServices.includes(s.title);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleService(s.title)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selected
                            ? 'border-[#23211D] bg-[#23211D] text-[#F7F3EC]'
                            : 'border-[#23211D]/15 bg-[#EFE9DF] text-[#23211D] hover:border-[#A67B48]'
                        }`}
                      >
                        {s.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Stage & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quote-stage"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    2. Project Stage
                  </label>
                  <select
                    id="quote-stage"
                    value={projectStage}
                    onChange={(e) => setProjectStage(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  >
                    {STAGE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-timeline"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    3. Target Timeline
                  </label>
                  <select
                    id="quote-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Full Name <span className="text-[#A67B48]">*</span>
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Work Email <span className="text-[#A67B48]">*</span>
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                  >
                    Company
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#23211D]"
                >
                  Project Summary <span className="text-[#A67B48]">*</span>
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your product goals, users, or integrations..."
                  className="mt-1.5 w-full rounded-lg border border-[#23211D]/15 bg-[#EFE9DF] px-3.5 py-2.5 text-sm text-[#23211D] focus:bg-[#F7F3EC] focus:outline-none focus:ring-2 focus:ring-[#A67B48]"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-[#23211D]/12 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[#23211D]/20 px-5 py-2.5 text-sm font-medium text-[#23211D] hover:bg-[#E4DDD1] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#23211D] px-6 py-2.5 text-sm font-semibold text-[#F7F3EC] hover:bg-[#A67B48] transition-colors"
                >
                  Generate Quote Brief
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
