import { motion } from 'framer-motion';
import { Wrench, Shield, Trees, FileText, Users, CheckCircle2 } from 'lucide-react';

const maintenanceFeatures = [
  {
    icon: Shield,
    title: 'Regular Caretaking & Security',
    desc: 'Periodic site inspections, compound wall checks, and security oversight to keep your vacant land or building protected.',
  },
  {
    icon: Trees,
    title: 'Fencing & Land Upkeep',
    desc: 'Boundary fencing, weed clearing, and seasonal landscaping to maintain property value and prevent encroachments.',
  },
  {
    icon: Users,
    title: 'Tenant & Rental Management',
    desc: 'End-to-end tenant coordination, rent collection tracking, and routine repair supervision for residential and commercial spaces.',
  },
  {
    icon: FileText,
    title: 'Tax & Utility Management',
    desc: 'Timely property tax payments, EB/water bill tracking, and statutory compliance updates for NRI and outstation owners.',
  },
];

const ServicesPropertyMaintenance = () => {
  return (
    <section id="property-maintenance" className="py-8 md:py-12 bg-[#EEF2F7] border-b border-slate-200/80 relative overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A335E]/5 text-[#D6B97B] font-bold tracking-widest uppercase text-xs">
            <Wrench size={14} />
            Ongoing Asset Care
          </span>
          <h2 className="text-3xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#1A335E] leading-tight">
            Property <span className="gold-gradient">Maintenance</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base font-normal">
            Comprehensive post-purchase and ongoing property management for landowners, NRIs, and institutional investors across Tamil Nadu and Bangalore.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {maintenanceFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-white border border-gray-200/80 hover:border-[#D6B97B] hover:shadow-lg transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1A335E]/10 flex items-center justify-center text-[#1A335E]">
                  <Icon size={20} />
                </div>
                <h3 className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#1A335E] text-base">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#1A335E]">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200">
            <CheckCircle2 size={14} className="text-[#B8860B]" /> Monthly &amp; Quarterly Inspection Reports
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200">
            <CheckCircle2 size={14} className="text-[#B8860B]" /> Dedicated NRI &amp; Outstation Support
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServicesPropertyMaintenance;
