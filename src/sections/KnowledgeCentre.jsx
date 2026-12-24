import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, TrendingUp, Scale } from 'lucide-react';
import BlogsGrid from './BlogsGrid';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const topics = [
  { label: 'Title Verification Guides', icon: BookOpen, bg: '#EFF3FA', color: '#1A335E', border: '#C5D3E8', iconColor: '#1A335E' },
  { label: 'Sale Deed, EC & Patta Laws', icon: FileText, bg: '#FEF9E7', color: '#7D5A0E', border: '#F0D88A', iconColor: '#B8860B' },
  { label: 'Market Investment Trends', icon: TrendingUp, bg: '#FEF9E7', color: '#7D5A0E', border: '#F0D88A', iconColor: '#C5A059' },
  { label: 'Stamp Duty & Registration', icon: Scale, bg: '#EFF3FA', color: '#1A335E', border: '#C5D3E8', iconColor: '#1A335E' },
];

const KnowledgeCentre = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.knowledge-fade-in',
        { y: 20, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="knowledge-centre" className="py-6 md:py-8 relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-white to-slate-50/80 border-t border-slate-200/80">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(197,160,89,0.08) 0%,transparent 70%)', transform: 'translate(20%,-20%)' }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle,rgba(26,51,94,0.06) 0%,transparent 70%)', transform: 'translate(-20%,20%)' }} />

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-200/90 relative overflow-hidden">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            {/* Full-width Header Content */}
            <div className="w-full space-y-4 text-center lg:text-left knowledge-fade-in">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#0D1B2A] leading-tight tracking-tight">
                  Knowledge Centre & <span className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C5A059] bg-clip-text text-transparent">Insights</span>
                </h2>
                <p className="text-xl sm:text-2xl font-bold text-[#1A335E] mt-2.5 leading-snug">
                  Property Intelligence & <span className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C5A059] bg-clip-text text-transparent">Regulatory Guides</span>
                </p>
              </div>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Make confident property decisions with practical guides, legal document breakdowns, emerging zone updates, and advisory insights prepared by our legal and real estate specialists.
              </p>

              {/* Topic Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                {topics.map((t, idx) => {
                  const Icon = t.icon;
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-2xs border transition-all hover:scale-105"
                      style={{
                        background: t.bg,
                        color: t.color,
                        borderColor: t.border,
                      }}
                    >
                      <Icon size={16} style={{ color: t.iconColor }} />
                      {t.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Blog Articles inside the same card with visual distinction */}
          <div className="mt-8 pt-8 border-t border-slate-200/80 bg-slate-50/70 -mx-6 -mb-6 md:-mx-8 md:-mb-8 px-6 pb-8 md:px-8 rounded-b-3xl">
            <BlogsGrid />
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeCentre;
