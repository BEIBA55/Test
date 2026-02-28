'use client';

import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    id: '1',
    author: 'Alex Chen',
    role: 'CTO at TechCorp',
    content:
      'The platform has transformed our blockchain infrastructure. 120K TPS with AI security — exactly what we needed for scaling our DeFi product.',
    rating: 5,
  },
  {
    id: '2',
    author: 'Maria Santos',
    role: 'Blockchain Developer',
    content:
      'Proof of Stake consensus and smart contract deployment are seamless. The documentation and API are excellent. Highly recommend!',
    rating: 5,
  },
  {
    id: '3',
    author: 'David Kim',
    role: 'Founder, Web3 Startup',
    content:
      'We migrated from Ethereum to this platform and never looked back. Transaction costs dropped 95%, and the AI-based security gives us peace of mind.',
    rating: 5,
  },
];

export default function Testimonials() {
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Serendale.ai',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: testimonials.length,
      bestRating: '5',
    },
    review: testimonials.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.author },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating,
        bestRating: 5,
      },
      reviewBody: t.content,
    })),
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 md:py-28 px-4 bg-[#000000] border-t border-white/5"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-normal text-center mb-4">
          What Our Users Say
        </h2>
        <p className="text-white/70 text-center max-w-2xl mx-auto mb-16">
          Join thousands of developers and enterprises who trust our technology
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ id, author, role, content, rating }, index) => (
            <article
              key={id}
              className={`p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col transition-all duration-300 hover:scale-[1.02] hover:border-white/20 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-primary-purple/10 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={
                isVisible
                  ? { animationDelay: `${index * 150}ms` }
                  : undefined
              }
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/90 mb-6 flex-grow">&ldquo;{content}&rdquo;</p>
              <div>
                <p className="font-normal">{author}</p>
                <p className="text-white/60 text-sm">{role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
