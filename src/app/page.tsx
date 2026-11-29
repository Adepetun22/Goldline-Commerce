import Image from 'next/image';
import { Header, Footer } from '@/components';

export default function Home() {
  return (
    <div className="flex flex-col gap-0 items-start justify-start relative bg-gradient-to-l from-[#131313] to-[#131313]">
      <Header />

      {/* Hero Section */}
      <section className="bg-[#131313] flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative pt-[32px] md:pt-[32px] lg:pt-[32px]">
        <div className="bg-[#0e0e0e] section-outer section-inner flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative overflow-hidden">
          {/* Glow effect */}
          <div className="hidden lg:block bg-[rgba(236,194,70,0.05)] rounded-xl shrink-0 w-[39.06%] h-[500px] absolute right-[25%] left-[35.94%] top-[-160px]" style={{ filter: 'blur(64px)' }}></div>
          
          <div className="grid-hero relative overflow-hidden w-full">
            {/* Hero Content — left on desktop, bottom on mobile */}
            <div className="flex flex-col gap-6 items-start justify-start w-full order-2 lg:order-1">
              <div className="flex items-center gap-2 justify-center sm:justify-start w-full">
                <div className="bg-[#ecc246] rounded-xl shrink-0 w-2 h-2"></div>
                <div className="heading-section">THE CHRONOS COLLECTION / 2026 EDITION</div>
              </div>
              <div className="flex flex-col gap-px items-center sm:items-start justify-start w-full">
                <h1 className="text-responsive-2xl heading-title text-center sm:text-left">The Chronos<br />Wristwatch.</h1>
                <div className="text-responsive-2xl heading-accent text-center sm:text-left">Monolithic Presence.</div>
              </div>
              <div className="body-text text-responsive-base max-w-xl">
                Sculpted from Grade 5 titanium and solid 18k brushed gold.
                Housing our proprietary Calibre GL-31 automatic mechanical
                movement with 72-hour reserve.
              </div>
              <div className="bg-[#1c1b1b] rounded-lg p-4 lg:p-6 flex flex-row flex-wrap gap-4 items-start justify-center w-full">
                <div className="flex flex-col gap-0 items-start justify-start flex-1">
                  <div className="flex items-center gap-1">
                    <div className="stat-value">41</div>
                    <div className="stat-unit">mm</div>
                  </div>
                  <div className="stat-label">CASE DIAMETER</div>
                </div>
                <div className="flex flex-col gap-0 items-start justify-start flex-1">
                  <div className="flex flex-col gap-0 items-start justify-start">
                    <div className="text-left font-inter text-xl leading-7 font-normal tracking-[-0.5px]">
                      <span className="text-[#e5e2e1]">18K</span>
                      <span className="text-[#ecc246]">•</span>
                      <span className="text-[#e5e2e1]">Ti</span>
                    </div>
                  </div>
                  <div className="stat-label">GRADE 5 & GOLD</div>
                </div>
                <div className="flex flex-col gap-0 items-start justify-start flex-1">
                  <div className="flex items-center gap-1">
                    <div className="stat-value">72</div>
                    <div className="stat-unit">h</div>
                  </div>
                  <div className="stat-label">POWER RESERVE</div>
                </div>
                <div className="flex flex-col gap-0 items-start justify-start flex-1">
                  <div className="flex items-center gap-1">
                    <div className="stat-value">100</div>
                    <div className="stat-unit">m</div>
                  </div>
                  <div className="stat-label">WATER RESIST</div>
                </div>
              </div>
              <div className="pt-1 flex flex-col sm:flex-row gap-4 items-center justify-start flex-wrap w-full">
                <button className="btn-primary flex-1 sm:flex-none relative">
                  <div className="absolute inset-0 bg-transparent" style={{ boxShadow: '0px 4px 6px -4px rgba(236, 194, 70, 0.1), 0px 10px 15px -3px rgba(236, 194, 70, 0.1)' }}></div>
                  CONFIGURE & RESERVE ($6,800)
                </button>
                <button className="btn-secondary flex-1 sm:flex-none">Explore Calibre Details →</button>
              </div>
            </div>

            {/* Watch Image Card — right on desktop, top on mobile */}
            <div className="bg-[#0e0e0e] rounded-lg relative overflow-hidden order-1 lg:order-2" style={{ boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)', aspectRatio: '4/3' }}>
              <Image
                src="/images/watch-engine0.png"
                alt="Chronos watch engine"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
              <div className="card-glass overlay-bottom z-10">
                <div className="bg-[#2e8b57] rounded-xl shrink-0 w-2 h-2"></div>
                <div className="flex flex-col gap-0 items-start justify-start shrink-0">
                  <div className="text-[#e5e2e1] font-liberation-mono text-xs leading-4 font-normal tracking-[0.96px]">GL-31 In-House Geneva Atelier</div>
                </div>
              </div>
              <div className="absolute inset-0 p-2 flex items-start justify-between z-10">
                <div className="bg-[rgba(32,31,31,0.80)] rounded-xl px-2 py-1 flex items-center gap-1 backdrop-blur-[12px]">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#ECC246" d="M6.75 13.1062L3 10.95C2.7625 10.8125 2.57812 10.6313 2.44688 10.4062C2.31563 10.1812 2.25 9.93125 2.25 9.65625V5.34375C2.25 5.06875 2.31563 4.81875 2.44688 4.59375C2.57812 4.36875 2.7625 4.1875 3 4.05L6.75 1.89375C6.9875 1.75625 7.2375 1.6875 7.5 1.6875C7.7625 1.6875 8.0125 1.75625 8.25 1.89375L12 4.05C12.2375 4.1875 12.4219 4.36875 12.5531 4.59375C12.6844 4.81875 12.75 5.06875 12.75 5.34375V9.65625C12.75 9.93125 12.6844 10.1812 12.5531 10.4062C12.4219 10.6313 12.2375 10.8125 12 10.95L8.25 13.1062C8.0125 13.2437 7.7625 13.3125 7.5 13.3125C7.2375 13.3125 6.9875 13.2437 6.75 13.1062V13.1062M6.75 11.3813V7.93125L3.75 6.1875V9.65625V9.65625V9.65625L6.75 11.3813V11.3813M8.25 11.3813L11.25 9.65625V9.65625V9.65625V6.1875L8.25 7.93125V11.3813V11.3813M0 3.75V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H3.75V1.5H1.5V1.5V1.5V3.75H0V3.75M3.75 15H1.5C1.0875 15 0.734375 14.8531 0.440625 14.5594C0.146875 14.2656 0 13.9125 0 13.5V11.25H1.5V13.5V13.5V13.5H3.75V15V15M11.25 15V13.5H13.5V13.5V13.5V11.25H15V13.5C15 13.9125 14.8531 14.2656 14.5594 14.5594C14.2656 14.8531 13.9125 15 13.5 15H11.25V15M13.5 3.75V1.5V1.5V1.5H11.25V0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V3.75H13.5V3.75M7.5 6.6375L10.4625 4.89375L7.5 3.1875V3.1875V3.1875L4.5375 4.89375L7.5 6.6375V6.6375M7.5 7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125M7.5 6.6375V6.6375V6.6375V6.6375V6.6375V6.6375M8.25 7.93125V7.93125V7.93125V7.93125V7.93125V7.93125M6.75 7.93125V7.93125V7.93125V7.93125V7.93125V7.93125" />
                  </svg>
                  <div className="text-[#e5e2e1] font-inter text-xs leading-4 font-medium uppercase tracking-[1.2px]">Click to view in 3D / ROTATE 360°</div>
                </div>
                <div className="bg-[rgba(32,31,31,0.80)] rounded-xl px-2 py-1 flex flex-col items-start justify-start backdrop-blur-[12px]">
                  <div className="text-[#c8c6c5] font-liberation-mono text-xs leading-4 font-normal tracking-[0.96px]">38° / 0°</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Specification Section */}
      <section className="bg-[#1c1b1b] section-outer section-inner flex flex-col gap-12 items-start justify-start self-stretch shrink-0 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-end justify-between flex-wrap w-full">
          <div className="flex flex-col gap-1 items-center lg:items-start justify-start flex-1 max-w-2xl text-center lg:text-left">
            <div className="heading-section">
              01 / ENGINEERING SPECIFICATION
            </div>
            <h2 className="text-responsive-xl heading-title">
              Forged at the Intersection of<br />
              Architecture and Horology.
            </h2>
          </div>
          <div className="flex-1 max-w-md text-center lg:text-left">
            <p className="body-text text-responsive-base">
              Every facet of the Chronos is engineered with architectural
              restraint—no decorative excess, only functional precision.
            </p>
          </div>
        </div>
        <div className="grid-specs-3">
          {/* Spec Card 1 */}
          <div className="spec-card">
            <div className="flex flex-col gap-4 items-start justify-start w-full">
              <div className="spec-icon">
                <svg width="11" height="18" viewBox="0 0 11 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#ECC246" d="M0.25 18L0 15.8L2.85 7.95C3.1 8.18333 3.37083 8.37917 3.6625 8.5375C3.95417 8.69583 4.26667 8.81667 4.6 8.9L1.85 16.45L0.25 18V18M10.75 18L9.15 16.45L6.4 8.9C6.73333 8.81667 7.04583 8.69583 7.3375 8.5375C7.62917 8.37917 7.9 8.18333 8.15 7.95L11 15.8L10.75 18V18M5.5 8C4.66667 8 3.95833 7.70833 3.375 7.125C2.79167 6.54167 2.5 5.83333 2.5 5C2.5 4.35 2.6875 3.77083 3.0625 3.2625C3.4375 2.75417 3.91667 2.4 4.5 2.2V0H6.5V2.2C7.08333 2.4 7.5625 2.75417 7.9375 3.2625C8.3125 3.77083 8.5 4.35 8.5 5C8.5 5.83333 8.20833 6.54167 7.625 7.125C7.04167 7.70833 6.33333 8 5.5 8V8M5.5 6C5.78333 6 6.02083 5.90417 6.2125 5.7125C6.40417 5.52083 6.5 5.28333 6.5 5C6.5 4.71667 6.40417 4.47917 6.2125 4.2875C6.02083 4.09583 5.78333 4 5.5 4C5.21667 4 4.97917 4.09583 4.7875 4.2875C4.59583 4.47917 4.5 4.71667 4.5 5C4.5 5.28333 4.59583 5.52083 4.7875 5.7125C4.97917 5.90417 5.21667 6 5.5 6V6" />
                </svg>
              </div>
              <h3 className="spec-title">Stepped Octagonal Bezel</h3>
              <p className="spec-desc">Hand-chamfered 18k brushed gold bezel catching glancing ambient light, engineered with micro-stepped depth inspired by brutalist monuments.</p>
            </div>
            <div className="pt-6 border-t border-[#353534] w-full">
              <div className="pt-4 flex items-center justify-between w-full">
                <div className="caption-text">TOLERANCE</div>
                <div className="spec-metric">±0.005mm</div>
              </div>
            </div>
          </div>

          {/* Spec Card 2 */}
          <div className="spec-card">
            <div className="flex flex-col gap-4 items-start justify-start w-full">
              <div className="spec-icon">
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#ECC246" d="M8 20C5.68333 19.4167 3.77083 18.0875 2.2625 16.0125C0.754167 13.9375 0 11.6333 0 9.1V3L8 0L16 3V9.1C16 11.6333 15.2458 13.9375 13.7375 16.0125C12.2292 18.0875 10.3167 19.4167 8 20V20M8 17.9C9.73333 17.35 11.1667 16.25 12.3 14.6C13.4333 12.95 14 11.1167 14 9.1V4.375L8 2.125L2 4.375V9.1C2 11.1167 2.56667 12.95 3.7 14.6C4.83333 16.25 6.26667 17.35 8 17.9V17.9M8 10V10V10V10V10V10V10V10V10V10" />
                </svg>
              </div>
              <h3 className="spec-title">Double-Domed Sapphire</h3>
              <p className="spec-desc">3.2mm anti-reflective sapphire crystal with dual-sided anti-glare coating, impervious to abrasion and optical distortion at extreme angles.</p>
            </div>
            <div className="pt-6 border-t border-[#353534] w-full">
              <div className="pt-4 flex items-center justify-between w-full">
                <div className="caption-text">MOHS HARDNESS</div>
                <div className="spec-metric">9.0 Grade</div>
              </div>
            </div>
          </div>

          {/* Spec Card 3 */}
          <div className="spec-card">
            <div className="flex flex-col gap-4 items-start justify-start w-full">
              <div className="spec-icon">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#ECC246" d="M16 12V8V8H2V8V12V12V12H16V12V12V12M16 6V2V2V2H2V2V2V6V6H16V6V6M2 14C1.45 14 0.979167 13.8042 0.5875 13.4125C0.195833 13.0208 0 12.55 0 12V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H16C16.55 0 17.0208 0.195833 17.4125 0.5875C17.8042 0.979167 18 1.45 18 2V12C18 12.55 17.8042 13.0208 17.4125 13.4125C17.0208 13.8042 16.55 14 16 14H2V14" />
                </svg>
              </div>
              <h3 className="spec-title">Integrated Ergonomics</h3>
              <p className="spec-desc">Seamless articulated lug geometry milled to 0.01mm tolerance, engineered to drape cleanly on any wrist profile without overhang.</p>
            </div>
            <div className="pt-6 border-t border-[#353534] w-full">
              <div className="pt-4 flex items-center justify-between w-full">
                <div className="caption-text">CURVATURE PITCH</div>
                <div className="spec-metric">14.2° Ergonomic</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Movement & Calibre Section */}
      <section className="bg-[#131313] section-outer section-inner flex flex-col gap-12 items-start justify-start self-stretch shrink-0 relative overflow-hidden">
        <div className="flex flex-col gap-1 items-center sm:items-start justify-start w-full text-center sm:text-left">
          <div className="heading-section">
            02 / MOVEMENT & CALIBRE
          </div>
          <h2 className="text-responsive-xl heading-title">
            Calibre GL-31. An Engine of Timeless Precision.
          </h2>
        </div>
        <div className="grid-specs">
          {/* Movement Image — LEFT (cols 1-7 in original) */}
          <div className="bg-[#1c1b1b] rounded-lg p-2 flex flex-col gap-0 items-center justify-start relative overflow-hidden order-1" style={{ boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
            <div className="p-2 flex items-center justify-between w-full">
              <div className="bg-[rgba(32,31,31,0.80)] rounded-xl px-2 py-1 flex items-center gap-1 backdrop-blur-[12px]">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#ECC246" d="M6.75 13.1062L3 10.95C2.7625 10.8125 2.57812 10.6313 2.44688 10.4062C2.31563 10.1812 2.25 9.93125 2.25 9.65625V5.34375C2.25 5.06875 2.31563 4.81875 2.44688 4.59375C2.57812 4.36875 2.7625 4.1875 3 4.05L6.75 1.89375C6.9875 1.75625 7.2375 1.6875 7.5 1.6875C7.7625 1.6875 8.0125 1.75625 8.25 1.89375L12 4.05C12.2375 4.1875 12.4219 4.36875 12.5531 4.59375C12.6844 4.81875 12.75 5.06875 12.75 5.34375V9.65625C12.75 9.93125 12.6844 10.1812 12.5531 10.4062C12.4219 10.6313 12.2375 10.8125 12 10.95L8.25 13.1062C8.0125 13.2437 7.7625 13.3125 7.5 13.3125C7.2375 13.3125 6.9875 13.2437 6.75 13.1062V13.1062M6.75 11.3813V7.93125L3.75 6.1875V9.65625V9.65625V9.65625L6.75 11.3813V11.3813M8.25 11.3813L11.25 9.65625V9.65625V9.65625V6.1875L8.25 7.93125V11.3813V11.3813M0 3.75V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H3.75V1.5H1.5V1.5V1.5V3.75H0V3.75M3.75 15H1.5C1.0875 15 0.734375 14.8531 0.440625 14.5594C0.146875 14.2656 0 13.9125 0 13.5V11.25H1.5V13.5V13.5V13.5H3.75V15V15M11.25 15V13.5H13.5V13.5V13.5V11.25H15V13.5C15 13.9125 14.8531 14.2656 14.5594 14.5594C14.2656 14.8531 13.9125 15 13.5 15H11.25V15M13.5 3.75V1.5V1.5V1.5H11.25V0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V3.75H13.5V3.75M7.5 6.6375L10.4625 4.89375L7.5 3.1875V3.1875V3.1875L4.5375 4.89375L7.5 6.6375V6.6375M7.5 7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125V7.48125M7.5 6.6375V6.6375V6.6375V6.6375V6.6375V6.6375M8.25 7.93125V7.93125V7.93125V7.93125V7.93125V7.93125M6.75 7.93125V7.93125V7.93125V7.93125V7.93125V7.93125" />
                </svg>
                <div className="text-[#e5e2e1] font-inter text-xs leading-4 font-medium uppercase tracking-[1.2px]">Click to view in 3D / ROTATE 360°</div>
              </div>
              <div className="bg-[rgba(32,31,31,0.80)] rounded-xl px-2 py-1 flex flex-col items-start justify-start backdrop-blur-[12px]">
                <div className="text-[#c8c6c5] font-liberation-mono text-xs leading-4 font-normal tracking-[0.96px]">38° / 0°</div>
              </div>
            </div>
            <div className="flex items-center justify-center w-full">
              <div className="relative w-full aspect-square max-h-[504px]">
                <Image
                  src="/images/full-gold-watch0.png"
                  alt="Full gold watch"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Movement Specs — RIGHT (cols 8-12 in original) */}
          <div className="flex flex-col gap-6 items-start justify-start w-full order-2">
            <div className="flex flex-col gap-2 items-start justify-start w-full">
              <h3 className="text-[#e5e2e1] font-inter text-2xl sm:text-[28px] leading-[34px] font-semibold tracking-[-0.28px]">
                28-Jewel In-House Automatic<br />
                Movement
              </h3>
              <p className="body-text text-responsive-base">
                Regulated to within -2/+2 seconds per day across five
                positions. Assembled entirely by hand by our master
                watchmakers in Geneva. Featuring circular Geneva stripes,
                chamfered bridges, and an 18k solid gold bidirectional
                oscillating weight.
              </p>
            </div>
            <div className="bg-[#1c1b1b] rounded-lg p-6 flex flex-col gap-4 items-start justify-start w-full">
              <div className="border-b border-[#353534] py-1 flex items-center justify-between w-full">
                <div className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">Oscillation Frequency</div>
                <div className="text-[#e5e2e1] font-liberation-mono text-sm leading-5 font-bold tracking-[0.28px]">28,800 vph (4 Hz)</div>
              </div>
              <div className="border-b border-[#353534] py-1 flex items-center justify-between w-full">
                <div className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">Synthetic Rubies</div>
                <div className="text-[#e5e2e1] font-liberation-mono text-sm leading-5 font-bold tracking-[0.28px]">28 Jewels</div>
              </div>
              <div className="border-b border-[#353534] py-1 flex items-center justify-between w-full">
                <div className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">Rotor Finish</div>
                <div className="text-[#ecc246] font-liberation-mono text-sm leading-5 font-bold tracking-[0.28px]">18K Solid Gold Skeleton</div>
              </div>
              <div className="border-b border-[#353534] py-1 flex items-center justify-between w-full">
                <div className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">Balance Spring</div>
                <div className="text-[#e5e2e1] font-liberation-mono text-sm leading-5 font-bold tracking-[0.28px]">Nivachron Anti-Magnetic</div>
              </div>
              <div className="py-1 flex items-center justify-between w-full">
                <div className="text-[#c8c6c5] font-inter text-sm leading-5 font-normal">Shock Protection</div>
                <div className="text-[#e5e2e1] font-liberation-mono text-sm leading-5 font-bold tracking-[0.28px]">Incabloc Multi-Axis</div>
              </div>
            </div>
            <div className="pt-1 flex items-center gap-4 w-full">
              <div className="flex items-center gap-2">
                <div className="bg-[#ecc246] rounded-xl px-2 py-1 flex flex-col items-center justify-center text-center">
                  <div className="text-[#3d2e00] font-inter text-[10px] leading-4 font-bold">COSC</div>
                </div>
                <div className="bg-[#353534] rounded-xl w-8 h-8 flex items-center justify-center">
                  <div className="text-[#e5e2e1] font-liberation-mono text-xs leading-4 font-normal">5P</div>
                </div>
              </div>
              <div className="body-text text-sm leading-5">
                Officially certified chronometer testing exceeds ISO 3159 parameters.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tactility & Finish Section */}
      <section className="bg-[#1c1b1b] section-outer section-inner flex flex-col gap-12 items-start justify-start self-stretch shrink-0 relative overflow-hidden">
        <div className="flex flex-col gap-1 items-center sm:items-start justify-start w-full text-center sm:text-left">
          <div className="heading-section">
            03 / TACTILITY & FINISH
          </div>
          <h2 className="text-responsive-xl heading-title">
            Macro Precision in Every Chamfer.
          </h2>
        </div>
        <div className="grid-finish">
          {/* Finish Details */}
          <div className="flex flex-col gap-8 items-start justify-start w-full">
            <div className="flex flex-col gap-1 items-start justify-start w-full">
              <div className="flex items-center gap-1">
                <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ECC246]">
                  <path d="M3.33333 14.99C2.70833 14.99 2.09028 14.8372 1.47917 14.5317C0.868056 14.2261 0.375 13.8233 0 13.3233C0.361111 13.3233 0.729167 13.181 1.10417 12.8962C1.47917 12.6115 1.66667 12.1983 1.66667 11.6567C1.66667 10.9622 1.90972 10.3719 2.39583 9.88583C2.88194 9.39972 3.47222 9.15667 4.16667 9.15667C4.86111 9.15667 5.45139 9.39972 5.9375 9.88583C6.42361 10.3719 6.66667 10.9622 6.66667 11.6567C6.66667 12.5733 6.34028 13.3581 5.6875 14.0108C5.03472 14.6636 4.25 14.99 3.33333 14.99V14.99M3.33333 13.3233C3.79167 13.3233 4.18403 13.1601 4.51042 12.8337C4.83681 12.5074 5 12.115 5 11.6567C5 11.4206 4.92014 11.2226 4.76042 11.0629C4.60069 10.9032 4.40278 10.8233 4.16667 10.8233C3.93056 10.8233 3.73264 10.9032 3.57292 11.0629C3.41319 11.2226 3.33333 11.4206 3.33333 11.6567C3.33333 11.9761 3.29514 12.2678 3.21875 12.5317C3.14236 12.7956 3.04167 13.0456 2.91667 13.2817C2.98611 13.3094 3.05556 13.3233 3.125 13.3233C3.19444 13.3233 3.26389 13.3233 3.33333 13.3233V13.3233M8.125 9.99L5.83333 7.69833L13.2917 0.24C13.4444 0.0872222 13.6354 0.00736111 13.8646 0.000416667C14.0938 -0.00652778 14.2917 0.0733333 14.4583 0.24L15.5833 1.365C15.75 1.53167 15.8333 1.72611 15.8333 1.94833C15.8333 2.17056 15.75 2.365 15.5833 2.53167L8.125 9.99V9.99M4.16667 11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567V11.6567" />
                </svg>
                <div className="text-[#ecc246] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.7px]">
                  DIRECTIONAL SATIN BRUSHED GOLD
                </div>
              </div>
              <p className="body-text text-responsive-base">
                18k gold alloy tempered for scratch resistance and given a
                meticulous 120-grit directional satin brush finish along the
                flanks, contrasting with mirror-polished bevels.
              </p>
            </div>
            <div className="flex flex-col gap-1 items-start justify-start w-full">
              <div className="flex items-center gap-1">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ECC246]">
                  <path d="M8.33333 16.6667C7.18056 16.6667 6.09722 16.4479 5.08333 16.0104C4.06944 15.5729 3.1875 14.9792 2.4375 14.2292C1.6875 13.4792 1.09375 12.5972 0.65625 11.5833C0.21875 10.5694 0 9.48611 0 8.33333C0 7.18056 0.21875 6.09722 0.65625 5.08333C1.09375 4.06944 1.6875 3.1875 2.4375 2.4375C3.1875 1.6875 4.06944 1.09375 5.08333 0.65625C6.09722 0.21875 7.18056 0 8.33333 0C9.48611 0 10.5694 0.21875 11.5833 0.65625C12.5972 1.09375 13.4792 1.6875 14.2292 2.4375C14.9792 3.1875 15.5729 4.06944 16.0104 5.08333C16.4479 6.09722 16.6667 7.18056 16.6667 8.33333C16.6667 9.48611 16.4479 10.5694 16.0104 11.5833C15.5729 12.5972 14.9792 13.4792 14.2292 14.2292C13.4792 14.9792 12.5972 15.5729 11.5833 16.0104C10.5694 16.4479 9.48611 16.6667 8.33333 16.6667V16.6667M9.16667 14.9375C10.8194 14.7292 12.2049 14.0035 13.3229 12.7604C14.441 11.5174 15 10.0417 15 8.33333C15 6.625 14.441 5.14931 13.3229 3.90625C12.2049 2.66319 10.8194 1.9375 9.16667 1.72917V14.9375V14.9375" />
                </svg>
                <div className="text-[#ecc246] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.7px]">
                  DEEP OBSIDIAN DIAL
                </div>
              </div>
              <p className="body-text text-responsive-base">
                Micro-fine matte textured dial treated with light-absorbing
                nanocoating to eliminate dial glare and accentuate the solid
                gold luminescent hands.
              </p>
            </div>
            <div className="flex flex-col gap-1 items-start justify-start w-full">
              <div className="flex items-center gap-1">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#ECC246" d="M9.04167 15C8.29167 15 7.65972 14.7431 7.14583 14.2292C6.63194 13.7153 6.375 13.0972 6.375 12.375C6.375 11.3194 6.80208 10.3646 7.65625 9.51042C8.51042 8.65625 9.57639 8.125 10.8542 7.91667C10.8125 7.41667 10.6875 7.03819 10.4792 6.78125C10.2708 6.52431 9.98611 6.39583 9.625 6.39583C9.20833 6.39583 8.75694 6.56944 8.27083 6.91667C7.78472 7.26389 7.20833 7.83333 6.54167 8.625C5.45833 9.91667 4.66319 10.7569 4.15625 11.1458C3.64931 11.5347 3.10417 11.7292 2.52083 11.7292C1.8125 11.7292 1.21528 11.4653 0.729167 10.9375C0.243056 10.4097 0 9.77083 0 9.02083C0 8.27083 0.163194 7.50347 0.489583 6.71875C0.815972 5.93403 1.36806 4.99306 2.14583 3.89583C2.40972 3.53472 2.60417 3.22917 2.72917 2.97917C2.85417 2.72917 2.91667 2.52778 2.91667 2.375C2.91667 2.27778 2.89931 2.20486 2.86458 2.15625C2.82986 2.10764 2.77778 2.08333 2.70833 2.08333C2.56944 2.08333 2.39583 2.17014 2.1875 2.34375C1.97917 2.51736 1.73611 2.78472 1.45833 3.14583L0 1.66667C0.444444 1.125 0.895833 0.711806 1.35417 0.427083C1.8125 0.142361 2.26389 0 2.70833 0C3.34722 0 3.88889 0.222222 4.33333 0.666667C4.77778 1.11111 5 1.66667 5 2.33333C5 2.73611 4.89583 3.18056 4.6875 3.66667C4.47917 4.15278 4.13194 4.73611 3.64583 5.41667C3.11806 6.16667 2.72569 6.82639 2.46875 7.39583C2.21181 7.96528 2.08333 8.46528 2.08333 8.89583C2.08333 9.13194 2.12153 9.31597 2.19792 9.44792C2.27431 9.57986 2.38194 9.64583 2.52083 9.64583C2.65972 9.64583 2.78125 9.60764 2.88542 9.53125C2.98958 9.45486 3.18056 9.27083 3.45833 8.97917C3.63889 8.78472 3.85417 8.54514 4.10417 8.26042C4.35417 7.97569 4.65972 7.625 5.02083 7.20833C5.89583 6.16667 6.6875 5.42361 7.39583 4.97917C8.10417 4.53472 8.84722 4.3125 9.625 4.3125C10.5556 4.3125 11.3194 4.625 11.9167 5.25C12.5139 5.875 12.8542 6.72917 12.9375 7.8125H15V9.89583H12.9375C12.8264 11.4514 12.4201 12.691 11.7188 13.6146C11.0174 14.5382 10.125 15 9.04167 15V15M9.08333 12.9167C9.52778 12.9167 9.90278 12.6632 10.2083 12.1562C10.5139 11.6493 10.7222 10.9444 10.8333 10.0417C10.1944 10.1944 9.63889 10.4965 9.16667 10.9479C8.69444 11.3993 8.45833 11.8472 8.45833 12.2917C8.45833 12.4861 8.51389 12.6389 8.625 12.75C8.73611 12.8611 8.88889 12.9167 9.08333 12.9167V12.9167" />
                </svg>
                <div className="text-[#ecc246] font-inter text-sm leading-5 font-semibold uppercase tracking-[0.7px]">CUSTOM ALLIGATOR STRAP</div>
              </div>
              <p className="body-text text-responsive-base">
                Hand-stitched French calfskin &amp; matte alligator leather with deployant titanium and 18k gold clasp engineered for effortless ergonomic closure.
              </p>
            </div>
          </div>

          {/* Finish Image */}
          <div className="bg-[#201f1f] rounded-lg flex flex-col gap-0 items-start justify-center relative overflow-hidden w-full" style={{ boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/images/gold-watch0.png"
                alt="Watch detail finish"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
              {/* Annotation: STEPPED BEZEL */}
              <div className="absolute flex items-center gap-2" style={{ left: '33%', top: '33%' }}>
                <div className="bg-[#ecc246] rounded-xl w-3 h-3 flex-shrink-0" style={{ boxShadow: '0px 0px 0px 4px rgba(236, 194, 70, 0.3)' }}></div>
                <div className="bg-[rgba(14,14,14,0.80)] rounded-sm p-1 backdrop-blur-[12px]">
                  <div className="text-[#ecc246] font-inter text-xs leading-4 font-medium uppercase tracking-[0.96px]">STEPPED BEZEL</div>
                </div>
              </div>
              {/* Annotation: KNURLED 18K CROWN */}
              <div className="absolute flex items-center gap-2" style={{ left: '48%', top: '62%' }}>
                <div className="bg-[#ecc246] rounded-xl w-3 h-3 flex-shrink-0" style={{ boxShadow: '0px 0px 0px 4px rgba(236, 194, 70, 0.3)' }}></div>
                <div className="bg-[rgba(14,14,14,0.80)] rounded-sm p-1 backdrop-blur-[12px]">
                  <div className="text-[#ecc246] font-inter text-xs leading-4 font-medium uppercase tracking-[0.96px]">KNURLED 18K CROWN</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editions Section */}
      <section className="section-outer section-inner flex flex-col gap-12 items-start justify-start self-stretch shrink-0 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center sm:justify-between self-stretch shrink-0 w-full relative">
          <div className="flex flex-col gap-1 items-center sm:items-start justify-start shrink-0 relative">
            <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
              <div className="text-[#ecc246] text-left font-['Inter-Medium',_sans-serif] text-xs leading-4 font-medium uppercase relative flex items-center justify-start" style={{ letterSpacing: '2.4px' }}>
                04 / EDITIONS
              </div>
            </div>
            <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
              <div className="text-[#e5e2e1] text-left font-['Inter-SemiBold',_sans-serif] text-[32px] sm:text-[40px] leading-[38px] sm:leading-[44px] font-semibold relative flex items-center justify-start" style={{ letterSpacing: '-1px' }}>
                The Chronos Series.
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-0 items-center sm:items-start justify-start shrink-0 relative">
            <div className="text-[#d1c5af] text-left font-['Inter-Regular',_sans-serif] text-base leading-[26px] font-normal relative flex items-center justify-start">
              Limited production run of 150 individually numbered pieces.
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start justify-center self-stretch shrink-0 relative">
          {/* Edition Card 1 */}
          <div className="bg-[#1c1b1b] rounded-lg p-8 flex flex-col items-start justify-between w-full sm:flex-1 relative">
            <div className="bg-[rgba(255,255,255,0.00)] rounded-lg shrink-0 absolute right-[0.33px] left-0 bottom-0 top-0" style={{
              boxShadow: '0px 4px 6px -4px rgba(0, 0, 0, 0.1), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
            }}></div>
            <div className="flex flex-col gap-4 items-start justify-start self-stretch shrink-0 relative">
              <div className="flex flex-row items-start justify-between self-stretch shrink-0 relative">
                <div className="bg-[rgba(236,194,70,0.20)] rounded-sm pt-1 pr-2 pb-1 pl-2 flex flex-col gap-0 items-start justify-start shrink-0 relative">
                  <div className="text-[#ecc246] text-left font-['Inter-Medium',_sans-serif] text-xs leading-4 font-medium uppercase relative flex items-center justify-start" style={{ letterSpacing: '1.2px' }}>
                    HERO EDITION
                  </div>
                </div>
                <div className="text-[#ecc246] text-left font-['Inter-SemiBold',_sans-serif] text-xl leading-7 font-semibold relative flex items-center justify-start">
                  $6,800
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#e5e2e1] text-left font-['Inter-SemiBold',_sans-serif] text-[28px] leading-[34px] font-semibold relative self-stretch flex items-center justify-start" style={{ letterSpacing: '-0.28px' }}>
                  Chronos Monolith
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#d1c5af] text-left font-['Inter-Regular',_sans-serif] text-sm leading-5 font-normal relative self-stretch flex items-center justify-start">
                  18k brushed gold bezel fused to black DLC
                  <br />
                  Grade 5 titanium chassis. Accompanied by
                  <br />
                  French alligator leather strap.
                </div>
              </div>
              <div className="pt-2 pb-2 flex flex-col gap-1 items-start justify-start self-stretch shrink-0 relative">
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    18K Gold &amp; Titanium DLC
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Calibre GL-31 Automatic
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Numbered 001 - 075
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-6 flex flex-col gap-0 items-start justify-start self-stretch shrink-0 h-[72px] relative">
              <div className="bg-[#ecc246] rounded pt-[13.5px] pb-[14.5px] flex flex-col gap-0 items-center justify-center self-stretch shrink-0 h-12 relative">
                <div className="text-[#3d2e00] text-center font-['Inter-SemiBold',_sans-serif] text-sm leading-5 font-semibold uppercase relative flex items-center justify-center" style={{ letterSpacing: '0.7px' }}>
                  CONFIGURE EDITION
                </div>
              </div>
            </div>
          </div>
          {/* Edition Card 2 */}
          <div className="bg-[#1c1b1b] rounded-lg p-8 flex flex-col items-start justify-between w-full sm:flex-1 relative">
            <div className="bg-[rgba(255,255,255,0.00)] rounded-lg shrink-0 absolute right-[0.33px] left-0 bottom-0 top-0" style={{
              boxShadow: '0px 4px 6px -4px rgba(0, 0, 0, 0.1), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
            }}></div>
            <div className="flex flex-col gap-4 items-start justify-start self-stretch shrink-0 relative">
              <div className="flex flex-row items-start justify-between self-stretch shrink-0 relative">
                <div className="bg-[#353534] rounded-sm pt-1 pr-2 pb-1 pl-2 flex flex-col gap-0 items-start justify-start shrink-0 relative">
                  <div className="text-[#c8c6c5] text-left font-['Inter-Medium',_sans-serif] text-xs leading-4 font-medium uppercase relative flex items-center justify-start" style={{ letterSpacing: '1.2px' }}>
                    PURE TITANIUM
                  </div>
                </div>
                <div className="text-[#e5e2e1] text-left font-['Inter-SemiBold',_sans-serif] text-xl leading-7 font-semibold relative flex items-center justify-start">
                  $5,400
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#e5e2e1] text-left font-['Inter-SemiBold',_sans-serif] text-[28px] leading-[34px] font-semibold relative self-stretch flex items-center justify-start" style={{ letterSpacing: '-0.28px' }}>
                  Chronos Stealth
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#d1c5af] text-left font-['Inter-Regular',_sans-serif] text-sm leading-5 font-normal relative self-stretch flex items-center justify-start">
                  Micro-blasted Grade 5 titanium case and dial
                  <br />
                  indices, matched with an architectural
                  <br />
                  vulcanized FKM rubber strap.
                </div>
              </div>
              <div className="pt-2 pb-2 flex flex-col gap-1 items-start justify-start self-stretch shrink-0 relative">
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#c8c6c5] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Grade 5 Micro-Blasted Titanium
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#c8c6c5] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Calibre GL-31 Matte Skeleton
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#c8c6c5] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Numbered 076 - 125
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-6 flex flex-col gap-0 items-start justify-start self-stretch shrink-0 h-[72px] relative">
              <div className="bg-[#353534] rounded pt-[13.5px] pb-[14.5px] flex flex-col gap-0 items-center justify-center self-stretch shrink-0 h-12 relative">
                <div className="text-[#e5e2e1] text-center font-['Inter-SemiBold',_sans-serif] text-sm leading-5 font-semibold uppercase relative flex items-center justify-center" style={{ letterSpacing: '0.7px' }}>
                  CONFIGURE EDITION
                </div>
              </div>
            </div>
          </div>
          {/* Edition Card 3 */}
          <div className="bg-[#1c1b1b] rounded-lg p-8 flex flex-col items-start justify-between w-full sm:flex-1 relative">
            <div className="bg-[rgba(255,255,255,0.00)] rounded-lg shrink-0 absolute right-[0.33px] left-0 bottom-0 top-0" style={{
              boxShadow: '0px 4px 6px -4px rgba(0, 0, 0, 0.1), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
            }}></div>
            <div className="flex flex-col gap-4 items-start justify-start self-stretch shrink-0 relative">
              <div className="flex flex-row items-start justify-between self-stretch shrink-0 relative">
                <div className="bg-[#353534] rounded-sm pt-1 pr-2 pb-1 pl-2 flex flex-col gap-0 items-start justify-start shrink-0 relative">
                  <div className="text-[#e2c766] text-left font-['Inter-Medium',_sans-serif] text-xs leading-4 font-medium uppercase relative flex items-center justify-start" style={{ letterSpacing: '1.2px' }}>
                    FULL PRECIOUS
                  </div>
                </div>
                <div className="text-[#ecc246] text-left font-['Inter-SemiBold',_sans-serif] text-xl leading-7 font-semibold relative flex items-center justify-start">
                  $14,200
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#e5e2e1] text-left font-['Inter-SemiBold',_sans-serif] text-[28px] leading-[34px] font-semibold relative self-stretch flex items-center justify-start" style={{ letterSpacing: '-0.28px' }}>
                  Chronos Aurelia
                </div>
              </div>
              <div className="flex flex-col gap-0 items-start justify-start self-stretch shrink-0 relative">
                <div className="text-[#d1c5af] text-left font-['Inter-Regular',_sans-serif] text-sm leading-5 font-normal relative self-stretch flex items-center justify-start">
                  Complete solid 18k yellow gold execution
                  <br />
                  featuring our integrated sculptural 3-link
                  <br />
                  brushed gold bracelet.
                </div>
              </div>
              <div className="pt-2 pb-2 flex flex-col gap-1 items-start justify-start self-stretch shrink-0 relative">
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#e2c766] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Solid 18K Yellow Gold Throughout
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#e2c766] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Integrated 18K Gold Bracelet
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-center justify-start self-stretch shrink-0 relative">
                  <div className="bg-[#e2c766] rounded-xl shrink-0 w-1.5 h-1.5 relative"></div>
                  <div className="text-[#c8c6c5] text-left font-['LiberationMono-Regular',_sans-serif] text-xs leading-4 font-normal relative flex items-center justify-start" style={{ letterSpacing: '0.96px' }}>
                    Strictly Limited to 25 Pieces
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-6 flex flex-col gap-0 items-start justify-start self-stretch shrink-0 h-[72px] relative">
              <div className="bg-[#353534] rounded pt-[13.5px] pb-[14.5px] flex flex-col gap-0 items-center justify-center self-stretch shrink-0 h-12 relative">
                <div className="text-[#e5e2e1] text-center font-['Inter-SemiBold',_sans-serif] text-sm leading-5 font-semibold uppercase relative flex items-center justify-center" style={{ letterSpacing: '0.7px' }}>
                  INQUIRE ALLOCATION
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0e0e0e] py-24 px-6 sm:px-12 lg:px-48 flex flex-col gap-0 items-center justify-center self-stretch shrink-0 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(236,194,70,0.05) 0%, rgba(236,194,70,0) 50%, rgba(236,194,70,0) 100%)' }}></div>
        <div className="bg-[#201f1f] rounded-lg p-8 sm:p-16 lg:p-24 flex flex-col gap-0 items-center justify-start w-full max-w-4xl relative overflow-hidden" style={{ boxShadow: '0px 25px 50px -12px rgba(0,0,0,0.25)' }}>
          <div className="pb-4 flex flex-col items-start justify-start">
            <div className="bg-[#353534] rounded-xl w-10 h-10 flex items-center justify-center">
              <svg width="15" height="17" viewBox="0 0 15 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill="#ECC246" d="M1.66667 16.6667C1.20833 16.6667 0.815972 16.5035 0.489583 16.1771C0.163194 15.8507 0 15.4583 0 15V3.33333C0 2.875 0.163194 2.48264 0.489583 2.15625C0.815972 1.82986 1.20833 1.66667 1.66667 1.66667H2.5V0H4.16667V1.66667H10.8333V0H12.5V1.66667H13.3333C13.7917 1.66667 14.184 1.82986 14.5104 2.15625C14.8368 2.48264 15 2.875 15 3.33333V15C15 15.4583 14.8368 15.8507 14.5104 16.1771C14.184 16.5035 13.7917 16.6667 13.3333 16.6667H1.66667V16.6667M1.66667 15H13.3333V6.66667H1.66667V15M1.66667 5H13.3333V3.33333H1.66667V5" />
              </svg>
            </div>
          </div>
          <div className="pb-1">
            <div className="text-[#ecc246] font-inter text-xs leading-4 font-medium uppercase tracking-[3px] text-center">HOROLOGICAL CONCIERGE</div>
          </div>
          <div className="pb-4 w-full max-w-2xl">
            <h2 className="text-responsive-2xl heading-title text-center">Schedule a Private Horology Viewing.</h2>
          </div>
          <div className="pb-8 w-full max-w-xl">
            <p className="body-text text-lg leading-7 text-center">Experience the Chronos Wristwatch in person at our Geneva, New York, or Tokyo ateliers, or arrange a private horological concierge consultation.</p>
          </div>
          <div className="flex flex-row flex-wrap gap-4 items-center justify-center w-full max-w-md">
            <button className="flex-1" style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: '1 1 0%',
              height: 56,
              minWidth: '173.6px',
              padding: '7.5px 32px 8.5px 32px',
              position: 'relative',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: '#ecc246',
              borderRadius: 4,
              boxShadow: '0px 4px 6px -4px rgba(236,194,70,0.15), 0px 10px 15px -3px rgba(236,194,70,0.15)',
              color: '#000000',
              textAlign: 'center',
              fontFamily: "'Inter-SemiBold', sans-serif",
              fontSize: 14,
              lineHeight: '20px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.7px',
            }}>
              SCHEDULE APPOINTMENT
            </button>
            <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill="#E5E2E1" d="M6 9L2.25 5.25L3.3 4.1625L5.25 6.1125V0H6.75V6.1125L8.7 4.1625L9.75 5.25L6 9V9M1.5 12C1.0875 12 0.734375 11.8531 0.440625 11.5594C0.146875 11.2656 0 10.9125 0 10.5V8.25H1.5V10.5H10.5V8.25H12V10.5C12 10.9125 11.8531 11.2656 11.5594 11.5594C11.2656 11.8531 10.9125 12 10.5 12H1.5V12" />
              </svg>
              Technical Dossier
            </button>
          </div>
          <div className="pt-8 flex flex-row flex-wrap gap-8 items-center justify-center w-full">
            <div className="flex items-center gap-1.5"><div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5"></div><div className="caption-text">RUE DU RHÔNE, GENEVA</div></div>
            <div className="flex items-center gap-1.5"><div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5"></div><div className="caption-text">MADISON AVE, NEW YORK</div></div>
            <div className="flex items-center gap-1.5"><div className="bg-[#ecc246] rounded-xl shrink-0 w-1.5 h-1.5"></div><div className="caption-text">GINZA, TOKYO</div></div>
          </div>
        </div>
      </section>

      <Footer className="self-stretch" />
    </div>
  );
}