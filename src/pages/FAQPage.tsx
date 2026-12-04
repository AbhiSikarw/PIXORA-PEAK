import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FAQ } from '../components/FAQ';

export const FAQPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main className="min-h-screen bg-[#E4DDD1] text-[#23211D] pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A67B48] hover:text-[#23211D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <FAQ showFullPageLink={false} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#23211D]/14 bg-[#23211D] p-6 sm:p-8 text-[#E4DDD1]">
          <div>
            <h2 className="text-2xl font-semibold text-[#F7F3EC]">
              Still have a specific technical question?
            </h2>
            <p className="mt-1 text-sm text-[#C9C0B3]">
              Reach our Gurugram team directly to discuss your architecture,
              timeline, or service inquiry.
            </p>
          </div>
          <Link
            to="/#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#B88A5A] px-6 py-3 text-sm font-semibold text-[#1D1B18] hover:bg-[#F7F3EC] transition-colors"
          >
            Contact Us
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
};
