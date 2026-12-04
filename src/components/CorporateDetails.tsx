import React from 'react';
import {
  Shield,
  Building,
  Calendar,
  FileCheck2,
  Users,
  Mail,
  Phone,
  Award,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { Reveal } from './Reveal';

const getInitials = (fullName: string) =>
  fullName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 3)
    .join('')
    .toUpperCase();

export const CorporateDetails: React.FC = () => {
  return (
    <section
      id="corporate-info"
      className="py-14 sm:py-18 bg-[#E4DDD1] text-[#23211D] border-t border-[#23211D]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#23211D]/12 pb-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A67B48]">
                Corporate Registry &amp; Leadership
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#23211D]">
                Official Corporate Information &amp; Board of Directors
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C554D] max-w-md">
              Verified public statutory details and executive leadership for{' '}
              {COMPANY_CONFIG.name}, incorporated in Haryana, India.
            </p>
          </div>

          {/* Row 1: Statutory Registration & Office Locations */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Statutory Registration */}
            <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#A67B48]">
                <FileCheck2 className="h-5 w-5" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#23211D]">
                  Incorporation Details
                </h3>
              </div>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                    Legal Entity Name
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-[#23211D]">
                    {COMPANY_CONFIG.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                    Corporate Identification Number (CIN)
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-[#23211D]">
                    {COMPANY_CONFIG.cin}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                    Date of Incorporation
                  </dt>
                  <dd className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-[#23211D]">
                    <Calendar className="h-4 w-4 text-[#A67B48]" />
                    <span>{COMPANY_CONFIG.dateOfIncorporation}</span>
                  </dd>
                </div>

                {/* Conditionally displayed ONLY when valid values are configured */}
                {COMPANY_CONFIG.gstNumber && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                      GSTIN
                    </dt>
                    <dd className="mt-0.5 font-mono font-medium text-[#23211D]">
                      {COMPANY_CONFIG.gstNumber}
                    </dd>
                  </div>
                )}
                {COMPANY_CONFIG.companyPan && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                      Company PAN
                    </dt>
                    <dd className="mt-0.5 font-mono font-medium text-[#23211D]">
                      {COMPANY_CONFIG.companyPan}
                    </dd>
                  </div>
                )}
                {COMPANY_CONFIG.websiteUrl && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                      Official Website
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#23211D]">
                      <a
                        href={COMPANY_CONFIG.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A67B48] underline"
                      >
                        {COMPANY_CONFIG.websiteUrl}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Registered & Branch Office */}
            <div className="rounded-xl border border-[#23211D]/12 bg-[#F7F3EC] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-[#A67B48]">
                <Building className="h-5 w-5" />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#23211D]">
                  Office Locations &amp; Direct Contact
                </h3>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                    Registered Office Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#23211D]">
                    {COMPANY_CONFIG.registeredAddress}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#5C554D]">
                    Branch Office Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#23211D]">
                    {COMPANY_CONFIG.branchOfficeAddress}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#23211D]/10 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23211D] hover:text-[#A67B48] break-all"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A67B48]" />
                    {COMPANY_CONFIG.email}
                  </a>
                  <a
                    href={COMPANY_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23211D] hover:text-[#A67B48]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#A67B48]" />
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                </div>
              </dl>
            </div>
          </div>

          {/* Row 2: Clean Executive Board of Directors Showcase */}
          <div className="mt-6 rounded-xl border border-[#23211D]/14 bg-[#23211D] p-6 sm:p-8 text-[#E4DDD1]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#DFD0B8]/14 pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5965E]/15 border border-[#C5965E]/40 text-[#DDA96F]">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#EFE6D8]">
                    Board of Directors
                  </h3>
                  <p className="text-xs text-[#CBBBA4]">
                    Executive Leadership &amp; Statutory Governance
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5965E]/35 bg-[#C5965E]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C594] self-start sm:self-auto">
                <Award className="h-3.5 w-3.5" />
                MCA Registered Directors
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {COMPANY_CONFIG.directors.map((director, idx) => {
                const pillars =
                  idx === 0
                    ? ['Corporate Governance', 'Client Partnerships', 'Strategic Growth']
                    : ['Technology Oversight', 'Delivery Excellence', 'Quality Assurance'];
                const titleDetail =
                  idx === 0
                    ? 'Director • Corporate Strategy & Governance'
                    : 'Director • Technology & Delivery Oversight';

                return (
                  <div
                    key={director.din}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#C5965E]/28 bg-[#181512]/92 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5965E]/70 hover:bg-[#1E1A15]"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {/* Executive Monogram Avatar */}
                          <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#C5965E]/60 bg-gradient-to-br from-[#3A3025] to-[#1D1813] text-lg font-bold tracking-wider text-[#E6C594] shadow-inner">
                            {getInitials(director.name)}
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl font-semibold tracking-wide text-[#EFE6D8] group-hover:text-[#DDA96F] transition-colors">
                              {director.name}
                            </h4>
                            <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#CBBBA4]">
                              {titleDetail}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5965E]/45 bg-[#C5965E]/14 px-3 py-1 text-xs font-mono font-semibold text-[#E6C594]">
                          <Shield className="h-3.5 w-3.5 text-[#DDA96F]" />
                          DIN: {director.din}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-[#CBBBA4]">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#26211B] px-2.5 py-1 border border-[#DFD0B8]/10">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                          Active Board Member
                        </span>
                        <span className="inline-flex items-center rounded-md bg-[#26211B] px-2.5 py-1 border border-[#DFD0B8]/10">
                          Gurugram, Haryana
                        </span>
                      </div>

                      <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#CBBBA4]/90">
                        Leading corporate governance, strategic technology
                        partnerships, and client delivery oversight for{' '}
                        {COMPANY_CONFIG.name}.
                      </p>

                      {/* Governance Focus Pillars */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {pillars.map((pillar) => (
                          <span
                            key={pillar}
                            className="rounded-full border border-[#C5965E]/25 bg-[#26211B]/80 px-3 py-1 text-[11px] font-medium text-[#E6C594]"
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Public Director Contact Actions */}
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#DFD0B8]/12 pt-4">
                      <a
                        href={`mailto:${director.email}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8]/16 bg-[#26211B] px-3.5 py-1.5 text-xs font-medium text-[#EFE6D8] hover:border-[#C5965E] hover:text-[#DDA96F] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#C5965E]" />
                        {director.email}
                      </a>
                      <a
                        href={`tel:${director.mobile.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B8]/16 bg-[#26211B] px-3.5 py-1.5 text-xs font-medium text-[#EFE6D8] hover:border-[#C5965E] hover:text-[#DDA96F] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#C5965E]" />
                        {director.mobile}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
