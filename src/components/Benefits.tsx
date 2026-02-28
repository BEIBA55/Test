'use client';

import { useEffect, useRef, useState } from 'react';

const benefits = [
  {
    icon: 'shield',
    title: 'AI-based Data Security',
    description:
      'Guaranteed protection of your data with advanced artificial intelligence algorithms and end-to-end encryption.',
  },
  {
    icon: 'bolt',
    title: '120K TPS Performance',
    description:
      'Lightning-fast blockchain technology that processes up to 120,000 transactions per second for seamless operations.',
  },
  {
    icon: 'chart',
    title: 'Proof of Stake',
    description:
      'Energy-efficient consensus algorithm that enables unlimited scalability without compromising on security.',
  },
  {
    icon: 'cube',
    title: 'Smart Contracts',
    description:
      'Deploy and execute smart contracts with full automation and transparent execution on our robust network.',
  },
  {
    icon: 'globe',
    title: 'Global Network',
    description:
      'Join a worldwide community of developers and enterprises building the next generation of decentralized applications.',
  },
  {
    icon: 'sparkles',
    title: 'Future-proof Technology',
    description:
      'Built with cutting-edge technology designed to evolve and scale with the demands of tomorrow.',
  },
];

export default function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="benefits"
      className="py-20 md:py-28 px-4 bg-[#000000] border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-normal text-center mb-4">
          Why Choose Us
        </h2>
        <p className="text-white/70 text-center max-w-2xl mx-auto mb-16">
          Discover the advantages that make our platform the best choice for
          blockchain and AI solutions
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map(({ icon, title, description }, index) => (
            <article
              key={title}
              className={`group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary-purple/50 hover:bg-white/[0.07] transition-all duration-300 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={
                isVisible
                  ? { animationDelay: `${index * 100}ms` }
                  : undefined
              }
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-purple/30 to-primary-pink/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BenefitIcon name={icon} />
              </div>
              <h3 className="text-xl font-normal mb-2">{title}</h3>
              <p className="text-white/70 leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitIcon({ name }: { name: string }) {
  const className = 'w-7 h-7 text-primary-pink';
  switch (name) {
    case 'shield':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
    case 'bolt':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      );
    case 'chart':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      );
    case 'cube':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      );
    case 'globe':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M12 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case 'sparkles':
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
          />
        </svg>
      );
    default:
      return null;
  }
}
