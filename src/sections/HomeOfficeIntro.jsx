import { Link } from 'react-router-dom';
import { MapPin, Building2, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import officeImg from '../assets/race_course_landmark.jpg';

const HomeOfficeIntro = () => {
  return (
    <section id="about-intro" className="pt-8 pb-5 md:pt-10 md:pb-7 bg-gradient-to-b from-white via-slate-50/60 to-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          
          {/* Left Column: Photo of Race Course Office */}
          <div className="lg:col-span-4 relative order-2 lg:order-1">
            <div className="relative max-w-[260px] sm:max-w-[280px] lg:max-w-[300px] mx-auto w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-200/80 group bg-slate-100">
              <img
                src={officeImg}
                alt="Lands N Deeds Race Course Office, Coimbatore"
                className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Office Location Badge */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xl rounded-2xl p-3 shadow-xl ring-1 ring-white/80 flex flex-col gap-2 transform translate-y-1 group-hover:translate-y-0 transition-all duration-500">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1A335E] to-[#0D1B2A] flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin size={17} className="text-white" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-slate-900 text-sm leading-tight truncate">
                      Race Course Landmark
                    </h4>
                    <p className="text-slate-600 text-[11px] font-medium mt-0.5 truncate">
                      Coimbatore • Corporate Office
                    </p>
                  </div>
                </div>
                <span className="self-start inline-flex px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider ring-1 ring-emerald-300">
                  ● Open For Advisory
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Text Explaining What We Do */}
          <div className="lg:col-span-8 space-y-5 order-1 lg:order-2">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#0D1B2A] leading-[1.12] tracking-tight">
                Who We Are & <span className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C5A059] bg-clip-text text-transparent">What We Do</span>
              </h2>

              <p className="text-xl sm:text-2xl font-bold text-[#1A335E] mt-2.5 leading-snug">
                Your Bridge to <span className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C5A059] bg-clip-text text-transparent">Secure, Risk-Free Real Estate</span>
              </p>
            </div>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal text-justify">
              Welcome to Lands N Deeds, Coimbatore’s premier real estate firm dedicated to helping you seamlessly buy, sell, and lease all types of lands, buildings, plots, and flats. As a RERA-registered official channel partner with a robust network across South India, we bring you premium layout, apartment, and industrial options. Our core distinction lies in our unified panel of retired experts specialized in Law, Land Records, Town & Country Planning, and Registration. We conduct a meticulous, 360-degree legal due diligence process that safeguards your investments from initial document verification to final registry filing. Experience a secure, stress-free real estate journey backed by certified experts and complete legal transparency.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeOfficeIntro;
