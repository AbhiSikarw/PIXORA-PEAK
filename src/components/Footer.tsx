import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { SERVICES } from '../data/content';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E1D1A] text-[#E4D8C4] border-t border-[#EFE6D8]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E9DFD1]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              aria-label="PIXORAPEAK PRIVATE LIMITED Top"
              className="inline-block"
            >
              <Logo variant="light" size="md" showSubtext={true} />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-[#E9DFD1]/75 max-w-sm">
              {COMPANY_CONFIG.name} delivers modern software, web, cloud, AI,
              and digital transformation solutions engineered in Gurugram,
              Haryana, India.
            </p>
            <p className="mt-3 text-xs font-mono text-[#B88A5A]">
              CIN: {COMPANY_CONFIG.cin}
            </p>

            {/* Social / Digital Channels */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                aria-label="Email PIXORAPEAK"
                title="Email PIXORAPEAK"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFD1]/18 bg-[#2E2C27] text-[#F5F0E8] hover:border-[#B88A5A] hover:bg-[#B88A5A] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFD1]/18 bg-[#2E2C27] text-[#F5F0E8] hover:border-[#B88A5A] hover:bg-[#B88A5A] hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFD1]/18 bg-[#2E2C27] text-[#F5F0E8] hover:border-[#B88A5A] hover:bg-[#B88A5A] hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              {COMPANY_CONFIG.websiteUrl && (
                <a
                  href={COMPANY_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official Website"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DFD1]/18 bg-[#2E2C27] text-[#F5F0E8] hover:border-[#B88A5A] hover:bg-[#B88A5A] hover:text-white transition-colors"
                >
                  <Globe className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88A5A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Services', id: 'services' },
                { label: 'Technologies', id: 'technologies' },
                { label: 'Process', id: 'process' },
                { label: 'Projects', id: 'projects' },
                { label: 'Corporate Info', id: 'corporate-info' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleSectionLink(e, item.id)}
                    className="text-[#E9DFD1]/80 hover:text-[#B88A5A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/faq"
                  className="text-[#E9DFD1]/80 hover:text-[#B88A5A] transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88A5A]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleSectionLink(e, 'services')}
                    className="text-[#E9DFD1]/80 hover:text-[#B88A5A] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88A5A]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B88A5A] mt-0.5" />
                <a
                  href={`mailto:${COMPANY_CONFIG.email}`}
                  className="text-[#F5F0E8] hover:text-[#B88A5A] break-all transition-colors"
                >
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B88A5A] mt-0.5" />
                <a
                  href={COMPANY_CONFIG.phoneHref}
                  className="text-[#F5F0E8] hover:text-[#B88A5A] transition-colors"
                >
                  {COMPANY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B88A5A] mt-0.5" />
                <span className="text-[#E9DFD1]/75 leading-relaxed">
                  {COMPANY_CONFIG.registeredAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DFD1]/65">
          <p>© 2026 PIXORAPEAK PRIVATE LIMITED. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-[#B88A5A] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-[#B88A5A] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
