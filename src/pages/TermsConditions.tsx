import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

export const TermsConditions: React.FC = () => {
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
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-[#5C554D]">
          {COMPANY_CONFIG.name} &bull; CIN: {COMPANY_CONFIG.cin}
        </p>

        <div className="mt-7 space-y-7 rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-9 text-sm sm:text-base leading-relaxed text-[#5C554D]">
          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing this website operated by {COMPANY_CONFIG.name}, you
              agree to comply with these Terms &amp; Conditions and all
              applicable laws of India.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              2. Services &amp; Project Engagements
            </h2>
            <p className="mt-2.5">
              Information on this website—including service descriptions and
              illustrative example showcases—is provided for general
              informational purposes. Specific project scopes, deliverables,
              timelines, and commercial terms are governed exclusively by
              executed master service agreements or statements of work.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              3. Intellectual Property
            </h2>
            <p className="mt-2.5">
              The PIXORAPEAK name, geometric peak logo, custom graphics, and
              original editorial content on this website remain the intellectual
              property of {COMPANY_CONFIG.name}. Third-party technology names
              and marks referenced in our technology stack remain the property
              of their respective owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[#25231F]">
              4. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-2.5">
              These terms are governed by the laws of India, with jurisdiction
              in Gurugram, Haryana. Inquiries may be directed to{' '}
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="font-semibold text-[#25231F] underline decoration-[#B88A5A]"
              >
                {COMPANY_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
