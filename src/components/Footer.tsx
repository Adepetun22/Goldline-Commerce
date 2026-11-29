import Link from 'next/link';
import Image from 'next/image';

interface FooterProps {
  className?: string;
}

export function Footer({ className = '' }: FooterProps) {
  const currentYear = 2026;

  const footerLinks = {
    shop: [
      { label: 'Collections', href: '#collections' },
      { label: 'New Arrivals', href: '#new-arrivals' },
      { label: 'Bespoke', href: '#bespoke' },
      { label: 'Gift Guide', href: '#gift-guide' },
    ],
    company: [
      { label: 'Our Story', href: '#our-story' },
      { label: 'Craftsmanship', href: '#craftsmanship' },
      { label: 'Sustainability', href: '#sustainability' },
      { label: 'Careers', href: '#careers' },
    ],
    support: [
      { label: 'Contact Us', href: '#contact' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Shipping', href: '#shipping' },
      { label: 'Returns', href: '#returns' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Accessibility', href: '#accessibility' },
    ],
  };

  const socialLinks = [
    { label: 'Instagram', href: '#', icon: 'instagram' },
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'YouTube', href: '#', icon: 'youtube' },
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  ];

  return (
    <footer className={`bg-[#0e0e0e] border-t border-[#353534] ${className}`} role="contentinfo">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          <div className="col-span-1 sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 shrink-0 mb-6" aria-label="Goldline Home">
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
            <p className="text-[#d1c5af] font-inter text-base leading-[26px] font-normal max-w-xs mb-8">
              Architectural luxury timepieces and bespoke objects. Forged at the intersection of architecture and horology.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-[#c8c6c5] hover:text-[#ecc246] transition-colors duration-200"
                  aria-label={social.label}
                >
                  {getSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>

          <nav className="col-span-1 lg:col-span-1" aria-labelledby="shop-heading">
            <h3 id="shop-heading" className="text-[#e5e2e1] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.6px] mb-4">
              Shop
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#d1c5af] font-inter text-base leading-[26px] font-normal hover:text-[#ecc246] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="col-span-1 lg:col-span-1" aria-labelledby="company-heading">
            <h3 id="company-heading" className="text-[#e5e2e1] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.6px] mb-4">
              Company
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#d1c5af] font-inter text-base leading-[26px] font-normal hover:text-[#ecc246] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="col-span-1 lg:col-span-1" aria-labelledby="support-heading">
            <h3 id="support-heading" className="text-[#e5e2e1] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.6px] mb-4">
              Support
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#d1c5af] font-inter text-base leading-[26px] font-normal hover:text-[#ecc246] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="col-span-1 lg:col-span-1" aria-labelledby="legal-heading">
            <h3 id="legal-heading" className="text-[#e5e2e1] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.6px] mb-4">
              Legal
            </h3>
            <ul className="space-y-3" role="list">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#d1c5af] font-inter text-base leading-[26px] font-normal hover:text-[#ecc246] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 lg:mt-16 pt-8 lg:pt-12 border-t border-[#353534]">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-4 lg:gap-8">
            <p className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">
              © {currentYear} Goldline. All rights reserved.
            </p>
            <div className="flex items-center gap-6 lg:gap-8">
              <Link
                href="#newsletter"
                className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal hover:text-[#ecc246] transition-colors duration-200"
              >
                Newsletter
              </Link>
              <Link
                href="#store-locator"
                className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal hover:text-[#ecc246] transition-colors duration-200"
              >
                Store Locator
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function getSocialIcon(icon: string) {
  const icons: Record<string, React.ReactNode> = {
    instagram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.51" />
      </svg>
    ),
    twitter: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
    youtube: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.44 24.1 24.1 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.44 24.1 24.1 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    ),
    linkedin: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  };

  return icons[icon] || null;
}