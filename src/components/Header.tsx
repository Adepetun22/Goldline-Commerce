'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MobileHeader } from './MobileHeader';

interface HeaderProps {
  className?: string;
}

export function Header({ className = '' }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isMobile) {
    return <MobileHeader isScrolled={isScrolled} />;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        isScrolled
          ? 'bg-[rgba(19,19,19,0.95)] backdrop-blur-[24px] shadow-[0px_1px_8px_0px_rgba(0,0,0,0.04)]'
          : 'bg-[rgba(19,19,19,0.80)] backdrop-blur-[24px]'
      } ${className}`}
      style={{
        boxShadow: isScrolled ? '0px 1px 8px 0px rgba(0, 0, 0, 0.04)' : undefined,
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Goldline Home">
          <Image
            src="/images/goldline-logo0.png"
            alt=""
            width={32}
            height={32}
            className="w-8 h-8 overflow-hidden"
            style={{ objectFit: 'cover', aspectRatio: '1' }}
            priority
          />
          <span className="text-[#e5e2e1] font-inter text-xl leading-7 font-semibold uppercase tracking-[-0.5px]">
            GOLDLINE
          </span>
        </Link>

        <nav className="flex items-center gap-8" role="navigation" aria-label="Main navigation">
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Collection', 'Our Story', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-[#d1c5af] font-inter text-sm leading-5 font-semibold tracking-[0.28px] hover:text-[#ecc246] transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="#configure"
              className="bg-[#c9a227] rounded px-6 py-2 text-[#3d2e00] font-inter text-sm leading-5 font-semibold tracking-[0.28px] hover:bg-[#ecc246] transition-colors duration-200 whitespace-nowrap"
            >
              Explore Collection
            </Link>
            <button
              className="bg-[#ecc246] rounded-xl w-8 h-8 flex items-center justify-center hover:bg-[#eab308] transition-colors duration-200"
              aria-label="Search"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6 6C5.175 6 4.46875 5.70625 3.88125 5.11875C3.29375 4.53125 3 3.825 3 3C3 2.175 3.29375 1.46875 3.88125 0.88125C4.46875 0.29375 5.175 0 6 0C6.825 0 7.53125 0.29375 8.11875 0.88125C8.70625 1.46875 9 2.175 9 3C9 3.825 8.70625 4.53125 8.11875 5.11875C7.53125 5.70625 6.825 6 6 6V6M0 12V9.9C0 9.475 0.109375 9.08437 0.328125 8.72812C0.546875 8.37187 0.8375 8.1 1.2 7.9125C1.975 7.525 2.7625 7.23438 3.5625 7.04063C4.3625 6.84688 5.175 6.75 6 6.75C6.825 6.75 7.6375 6.84688 8.4375 7.04063C9.2375 7.23438 10.025 7.525 10.8 7.9125C11.1625 8.1 11.4531 8.37187 11.6719 8.72812C11.8906 9.08437 12 9.475 12 9.9V12H0V12M1.5 10.5H10.5V9.9C10.5 9.7625 10.4656 9.6375 10.3969 9.525C10.3281 9.4125 10.2375 9.325 10.125 9.2625C9.45 8.925 8.76875 8.67188 8.08125 8.50313C7.39375 8.33438 6.7 8.25 6 8.25C5.3 8.25 4.60625 8.33438 3.91875 8.50313C3.23125 8.67188 2.55 8.925 1.875 9.2625C1.7625 9.325 1.67188 9.4125 1.60312 9.525C1.53437 9.6375 1.5 9.7625 1.5 9.9V10.5V10.5M6 4.5C6.4125 4.5 6.76562 4.35312 7.05937 4.05937C7.35312 3.76562 7.5 3.4125 7.5 3C7.5 2.5875 7.35312 2.23438 7.05937 1.94062C6.76562 1.64687 6.4125 1.5 6 1.5C5.5875 1.5 5.23438 1.64687 4.94063 1.94062C4.64688 2.23438 4.5 2.5875 4.5 3C4.5 3.4125 4.64688 3.76562 4.94063 4.05937C5.23438 4.35312 5.5875 4.5 6 4.5V4.5M6 3V3V3V3V3V3V3V3V3V3M6 10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5V10.5"
                  fill="#3D2E00"
                />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}