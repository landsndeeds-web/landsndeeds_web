import { motion } from 'framer-motion';
import { Scale, FileText, ShieldCheck, FileCheck } from 'lucide-react';

const legalServicesList = [
  {
    icon: FileText,
    title: "30+ Years Title Search & Legal Opinion",
    desc: "In-depth tracing of ownership history, parent deed verification, and comprehensive legal search reports prepared by senior Advocates."
  },
  {
    icon: Scale,
    title: "Document Drafting & Vetting",
    desc: "Meticulous drafting and verification of Sale Deeds, Lease Agreements, Power of Attorney, Settlement Deeds, and Joint Venture contracts."
  },
  {
    icon: ShieldCheck,
    title: "Revenue & Patta Validation",
    desc: "Cross-checking Patta, Chitta, Adangal, FMB Sketches, and Town Survey Land Records (TSLR) with Tamil Nadu Revenue Department registers."
  },
  {
    icon: FileCheck,
    title: "Litigation & Court Stay Inspection",
    desc: "Thorough verification with civil courts and sub-registrar offices to ensure zero pending litigation, mortgages, or court attachments."
  }
];

const ServicesLegal = () => {
  return (
    <section id="property-legal-services" className="py-8 md:py-12 bg-white relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A335E]/5 text-[#D6B97B] font-bold tracking-widest uppercase text-xs">
            <Scale size={14} />
            Legal Verification &amp; Advisory
          </span>
          <h2 className="text-3xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#1A335E] leading-tight">
            Property - <span className="gold-gradient">Legal Services</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base font-normal">
            Navigating property law requires absolute precision. Our legal team, guided by senior Advocates and legal specialists, delivers watertight legal opinions, title checks, and document drafting to safeguard your investments across Tamil Nadu.
          </p>
        </div>

        {/* 4-Column Cards Grid matching other sections */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {legalServicesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-slate-50 border border-gray-200/80 hover:border-[#D6B97B] hover:shadow-lg transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1A335E]/10 flex items-center justify-center text-[#1A335E]">
                  <Icon size={20} />
                </div>
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#1A335E] text-base">{item.title}</h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesLegal;
