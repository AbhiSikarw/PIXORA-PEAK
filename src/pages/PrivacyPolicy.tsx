import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className="min-h-screen bg-[#EFE9DF] text-[#23211D] pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A67B48] hover:text-[#23211D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#23211D]">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-[#5C554D]">
          Effective Date: {COMPANY_CONFIG.dateOfIncorporation} &bull;{' '}
          {COMPANY_CONFIG.name}
        </p>

        <div className="mt-7 space-y-7 rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-9 text-sm sm:text-base leading-relaxed text-[#5C554D]">
          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              1. Introduction
            </h2>
            <p className="mt-2.5">
              {COMPANY_CONFIG.name} (&ldquo;PIXORAPEAK&rdquo;, &ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is
              committed to protecting business and personal information shared
              with us through our website and communication channels.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              2. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you contact us via email, phone, or our project inquiry form,
              we collect only the information you voluntarily provide—such as
              your full name, email address, company name, selected service, and
              project description—strictly to respond to your inquiry and
              evaluate potential business engagement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              3. Use &amp; Protection of Information
            </h2>
            <p className="mt-2.5">
              We do not sell, rent, or trade your personal or organizational
              information with third parties. Access to inquiry details is
              restricted to authorized representatives of {COMPANY_CONFIG.name}{' '}
              for client communication, project scoping, and legal compliance.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2.5">
              For privacy questions, corrections, or data deletion requests,
              please contact us at{' '}
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="font-semibold text-[#25231F] underline decoration-[#B88A5A]"
              >
                {COMPANY_CONFIG.email}
              </a>{' '}
              or write to our Registered Office at{' '}
              {COMPANY_CONFIG.registeredAddress}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
