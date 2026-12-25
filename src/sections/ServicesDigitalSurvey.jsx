import { motion } from 'framer-motion';
import { Map, Layers, Compass, FileText } from 'lucide-react';

const surveyFeatures = [
  {
    icon: Compass,
    title: "DGPS & Total Station Survey",
    desc: "Utilizing high-precision Differential GPS (DGPS) and Total Station laser tools to record millimeter-accurate boundary points."
  },
  {
    icon: Map,
    title: "Government FMB Sketch Correlation",
    desc: "Cross-matching physical ground coordinates with official Government FMB (Field Measurement Book) sketches and Village Maps."
  },
  {
    icon: Layers,
    title: "Plot & Layout Boundary Demarcation",
    desc: "Demarcating individual plot boundaries, road widths, corner stones, and setback lines for layouts and industrial land parcels."
  },
  {
    icon: FileText,
    title: "Digital CAD & GIS Survey Reports",
    desc: "Delivering digital CAD drawings, geo-referenced GIS map overlays, and authenticated land survey certificates."
  }
];

const ServicesDigitalSurvey = () => {
  return (
    <section id="digital-survey" className="py-8 md:py-12 bg-[#FAF8F2] relative overflow-hidden border-y border-amber-200/40">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A335E]/5 text-[#D6B97B] font-bold tracking-widest uppercase text-xs">
            <Map size={14} />
            Precision Measurement &amp; Mapping
          </span>
          <h2 className="text-3xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#1A335E] leading-tight">
            Digital <span className="gold-gradient">Survey</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base font-normal">
            Accurate land boundaries are the bedrock of safe real estate transactions. Our digital land survey unit uses advanced DGPS technology, Total Station systems, and GIS mapping to define exact land extents across Tamil Nadu.
          </p>
        </div>

        {/* 4-Column Cards Grid matching other sections */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {surveyFeatures.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-white border border-amber-200/60 hover:border-[#D6B97B] hover:shadow-lg transition-all duration-300 space-y-3"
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

export default ServicesDigitalSurvey;
