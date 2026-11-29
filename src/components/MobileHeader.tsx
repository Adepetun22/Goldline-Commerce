'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface MobileHeaderProps {
  isScrolled: boolean;
}

export function MobileHeader({ isScrolled }: MobileHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolledMobile, setIsScrolledMobile] = useState(false);

  useEffect(() => {
    setIsScrolledMobile(isScrolled);
  }, [isScrolled]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Collection', href: '#collection' },
    { label: 'Our Story', href: '#our-story' },
    { label: 'Contact', href: '#contact' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] h-16 lg:hidden transition-all duration-300 ${
          isScrolledMobile
            ? 'bg-[rgba(19,19,19,0.95)] backdrop-blur-[24px] shadow-[0px_1px_8px_0px_rgba(0,0,0,0.04)]'
            : 'bg-[rgba(19,19,19,0.80)] backdrop-blur-[24px]'
        }`}
        style={{
          boxShadow: isScrolledMobile ? '0px 1px 8px 0px rgba(0, 0, 0, 0.04)' : undefined,
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Goldline Home">
            <Image
              src="/images/goldline-logo0.png"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 overflow-hidden"
              style={{ objectFit: 'cover', aspectRatio: '1' }}
              priority
            />
            <span className="text-[#e5e2e1] font-inter text-lg leading-6 font-semibold uppercase tracking-[-0.5px]">
              GOLDLINE
            </span>
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative z-[70] p-2 rounded-lg bg-[#201f1f] text-[#e5e2e1] hover:bg-[#353534] transition-colors duration-200"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[65] lg:hidden bg-[rgba(19,19,19,0.98)] backdrop-blur-[24px] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex-1 overflow-y-auto px-6 py-16 flex flex-col">
            <nav className="flex-1 flex flex-col gap-6" role="navigation" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="text-[#e5e2e1] font-inter text-2xl leading-8 font-medium uppercase tracking-[-0.5px] hover:text-[#ecc246] transition-colors duration-200 pb-4 border-b border-[#353534]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-4 pt-8 border-t border-[#353534]">
              <Link
                href="#configure"
                onClick={closeMenu}
                className="bg-[#c9a227] rounded px-6 py-4 text-center text-[#3d2e00] font-inter text-base leading-6 font-semibold tracking-[0.28px] hover:bg-[#ecc246] transition-colors duration-200"
              >
                Explore Collection
              </Link>
              <button
                onClick={closeMenu}
                className="bg-[#201f1f] rounded-xl px-6 py-4 text-center text-[#e5e2e1] font-inter text-base leading-6 font-semibold tracking-[0.28px] hover:bg-[#353534] transition-colors duration-200"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}