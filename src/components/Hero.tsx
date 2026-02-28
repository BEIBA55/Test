import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center pt-24 pb-8 px-4 overflow-hidden">
      {/* Background glow effects */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[60%] bg-gradient-to-t from-primary-purple/20 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full bg-primary-pink/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full bg-primary-purple/10 blur-3xl" />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto text-center mt-12 md:mt-20 lg:mt-24">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-3">
          <span
            className="bg-clip-text text-transparent whitespace-nowrap uppercase"
            style={{
              backgroundImage:
                'linear-gradient(90deg, #FF3BFF 0%, #ECBFBF 35%, #5C24FF 65%, #D94FD5 100%)',
            }}
          >
            THE BEST WEBSITE EVER
          </span>
          <br />
          <span className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal">
            <span className="uppercase">S</span>calable.
          </span>
        </h1>

        <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
          Our technology performing fast blockchain (120K TPS) and it has
          guaranteed AI-based data security. Proof of Stake, its consensus
          algorithm enables unlimited speeds.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center sm:items-stretch w-full sm:w-auto">
          <span
            className="rounded-full p-[2px] w-full sm:w-auto flex justify-center"
            style={{
              background: 'linear-gradient(90deg, #FF3BFF 0%, #ECBFBF 35%, #5C24FF 65%, #D94FD5 100%)',
            }}
          >
            <Link
              href="#get-started"
              className="inline-flex items-center justify-center w-full px-10 py-4 text-base rounded-full font-normal text-white bg-[#000000] hover:opacity-90 transition-opacity"
            >
              Get started
            </Link>
          </span>
          <Link
            href="#read-more"
            className="inline-flex items-center justify-center w-full sm:w-auto px-10 py-4 text-base rounded-full font-normal text-white border-2 border-white/60 bg-[#000000] hover:border-white/90 transition-colors"
          >
            Read more
          </Link>
        </div>
      </div>

      {/* Hero illustration */}
      <div className="relative z-10 w-full px-2 md:px-4 -mt-8 md:-mt-16 flex-1 flex min-h-[220px] md:min-h-0 pointer-events-none">
        <div className="relative w-full max-w-7xl mx-auto aspect-[4/3] sm:aspect-[2/1] md:aspect-[21/9] pointer-events-none">
          <Image
            src="/photo/hero.png"
            alt="Futuristic AI and blockchain technology — infinity symbol with robotic elements"
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 100vw, 1400px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
