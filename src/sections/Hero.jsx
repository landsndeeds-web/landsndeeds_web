import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

// Import images for slideshow
import homeBanner1 from '../assets/homeBanner1.webp';
import homeBanner2 from '../assets/homeBanner2.webp';

const Hero = () => {
  const containerRef = useRef(null);
  const textContainerRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const slides = [
    {
      image: homeBanner1,
      tagline: "Verified Properties Across Tamil Nadu",
      headline: "Trusted For Every Deal",
      subtext: "South India's premium real estate firm providing guaranteed due diligence, marketing, and registration under one single roof."
    },
    {
      image: homeBanner2,
      tagline: "Buy · Sell · Lease · Invest",
      headline: "Trusted For Every Deal",
      subtext: "South India's premium real estate firm providing guaranteed due diligence, marketing, and registration under one single roof."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Animation for each slide change
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(".reveal-tagline",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(".reveal-word",
          { y: 60, skewY: 7, opacity: 0 },
          { y: 0, skewY: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power4.out" },
          "-=0.6"
        )
        .fromTo(".reveal-subtext",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        )
        .fromTo(".reveal-btn",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
          "-=0.6"
        );
    }, textContainerRef);

    return () => ctx.revert();
  }, [currentImageIndex]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-bg",
        { scale: 1.2 },
        { scale: 1, duration: 2.5, ease: "power2.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = slides[currentImageIndex];

  return (
    <section ref={containerRef} className="relative h-[100dvh] min-h-[560px] max-h-[900px] w-full overflow-hidden flex items-center bg-[#0D1B2A] pt-24 pb-12">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero-bg absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1500 ease-in-out ${i === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
        {/* Balanced overlay: keeps the banner images clear and visible while ensuring sharp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/85 via-[#0D1B2A]/45 to-transparent z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/40 via-transparent to-black/15 z-[1]" />
      </div>

      <div ref={textContainerRef} className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-3xl space-y-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          <div className="overflow-hidden">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-['Plus_Jakarta_Sans',sans-serif] font-black !text-white leading-[1.15] tracking-tight">
              {currentSlide.headline.split(' ').map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
                  <span className="reveal-word inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="overflow-hidden">
            <p className="reveal-subtext text-base sm:text-lg lg:text-xl text-slate-100 max-w-2xl leading-relaxed font-normal">
              {currentSlide.subtext}
            </p>
          </div>
        </div>

        {/* Right Side: Expert In Box */}
        <div className="bg-[#0D1B2A]/80 backdrop-blur-md border border-[#F3DA90]/40 rounded-2xl p-6 sm:p-7 text-white shadow-2xl max-w-sm w-full shrink-0">
          <h3 className="text-lg sm:text-xl font-['Plus_Jakarta_Sans',sans-serif] font-extrabold !text-[#F3DA90] uppercase tracking-wider mb-3.5">
            Expert in
          </h3>
          <ul className="space-y-2.5 text-base sm:text-lg font-semibold text-white">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3DA90] shrink-0" />
              <span>Legal Services</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3DA90] shrink-0" />
              <span>Consultation</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3DA90] shrink-0" />
              <span>360° Due Diligence</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F3DA90] shrink-0" />
              <span>Digital Survey</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImageIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-500 cursor-pointer border-0 p-0 ${i === currentImageIndex ? 'w-8 bg-[#c5a059]' : 'w-2 bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
