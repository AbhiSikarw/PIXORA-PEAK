import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetId = href.replace('#', '');

    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage || mobileOpen
          ? 'bg-[#1A1815]/96 backdrop-blur-md border-b border-[#C5965E]/25 shadow-[0_6px_28px_rgba(0,0,0,0.28)]'
          : 'bg-[#1A1815]/75 backdrop-blur-sm border-b border-[#E8DAC3]/12'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Left: Custom PIXORAPEAK Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E] rounded-lg"
            aria-label="PIXORAPEAK PRIVATE LIMITED Home"
          >
            <Logo variant="light" size="sm" showSubtext={true} />
          </a>

          {/* Center/Right Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium tracking-wide text-[#EFE6D8]/90 transition-colors duration-200 hover:text-[#DDA96F]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#C5965E] px-5 py-2.5 text-sm font-semibold text-[#1A1815] transition-all duration-200 hover:bg-[#EFE6D8] hover:text-[#1A1815] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EFE6D8]"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#EFE6D8] hover:bg-[#2A2620] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1A1815] border-t border-[#C5965E]/20 shadow-xl">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#EFE6D8] hover:bg-[#2A2620] hover:text-[#DDA96F] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#EFE6D8]/12">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5965E] px-5 py-3 text-sm font-semibold text-[#1A1815] hover:bg-[#EFE6D8] transition-colors"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
