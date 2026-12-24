import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Construction, ArrowLeft, Phone } from 'lucide-react';

const Registration = () => {
  useEffect(() => {
    document.title = 'Registration - Under Development | Lands N Deeds';
  }, []);

  return (
    <main className="pt-32 md:pt-36 pb-20 bg-slate-50 min-h-[80vh] flex items-center">
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80 space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#1A335E]/10 text-[#B8860B] flex items-center justify-center mx-auto">
            <Construction size={32} />
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 font-extrabold tracking-widest uppercase text-xs">
            Under Development
          </span>

          <h1 className="text-3xl sm:text-4xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#0D1B2A]">
            Registration Portal <span className="bg-gradient-to-r from-[#B8860B] via-[#D4AF37] to-[#C5A059] bg-clip-text text-transparent">Coming Soon</span>
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We are currently building our online Registration portal to serve you better. In the meantime, please contact our team directly for end-to-end property registration assistance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#0D1B2A] text-[#0D1B2A] font-bold text-xs uppercase tracking-wider hover:bg-[#0D1B2A] hover:text-[#F3DA90] transition-all"
            >
              <ArrowLeft size={14} />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F3DA90] via-[#E5C378] to-[#D4AF37] text-[#0D1B2A] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
            >
              <Phone size={14} />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Registration;
