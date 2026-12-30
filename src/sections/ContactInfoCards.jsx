import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const contactCards = [
  {
    icon: MapPin,
    title: 'Our Offices',
    lines: [
      'Coimbatore: 42, West Club Road, Race Course, Coimbatore - 641018.',
      'Bangalore: X204, Concorde Silicon Valley, Neeladiri Road, Electronic City phase I, Bangalore - 560100.',
    ],
    cta: {
      label: 'Coimbatore Directions',
      href: 'https://maps.app.goo.gl/dFUv4femmkoFurBy8',
    },
    secondaryCta: {
      label: 'Bangalore Directions',
      href: "https://www.google.com/maps/place/12%C2%B050'17.7%22N+77%C2%B039'07.5%22E/@12.8382454,77.6495095,858m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d12.8382454!4d77.6520844?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    color: '#1A335E',
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['0422-4359777', '+91 70105 92827', '+91 99449 92530'],
    cta: { label: 'Call Now', href: 'tel:04224359777' },
    color: '#D6B97B',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['landsndeeds@gmail.com'],
    cta: { label: 'Send Email', href: 'mailto:landsndeeds@gmail.com' },
    color: '#1A335E',
  },
];

const ContactInfoCards = () => {
  return (
    <section className="py-10 md:py-14 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-8 space-y-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A335E]/5 text-[#D6B97B] font-bold tracking-widest uppercase text-xs">
            <MapPin size={14} />
            Our Contact Details
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#1A335E]">
            Reach Us <span className="gold-gradient">Anywhere</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg leading-relaxed">
            Visit our office, call, or email — we're always available to assist with your property queries.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="bg-white p-5 sm:p-6 rounded-xl border border-gray-200/80 shadow-sm hover:border-[#D6B97B] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <h3 className={`font-['Plus_Jakarta_Sans',sans-serif] font-bold text-lg ${card.title === 'Our Offices' ? '!text-[#B8860B]' : 'text-[#1A335E]'}`}>{card.title}</h3>
                  <div className="space-y-1.5">
                    {card.lines.map((line, i) => {
                      if (line.startsWith('Coimbatore:')) {
                        return (
                          <p key={i} className="text-slate-800 text-sm sm:text-base leading-relaxed">
                            <span className="text-[#1A335E] font-bold">Coimbatore:</span>{' '}
                            <a
                              href="https://maps.app.goo.gl/dFUv4femmkoFurBy8"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#B8860B] underline decoration-slate-300 underline-offset-2 transition-colors"
                            >
                              {line.replace('Coimbatore:', '').trim()}
                            </a>
                          </p>
                        );
                      }
                      if (line.startsWith('Bangalore:')) {
                        return (
                          <p key={i} className="text-slate-800 text-sm sm:text-base leading-relaxed">
                            <span className="text-[#B8860B] font-bold">Bangalore:</span>{' '}
                            <a
                              href="https://www.google.com/maps/place/12%C2%B050'17.7%22N+77%C2%B039'07.5%22E/@12.8382454,77.6495095,858m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d12.8382454!4d77.6520844?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[#B8860B] underline decoration-slate-300 underline-offset-2 transition-colors"
                            >
                              {line.replace('Bangalore:', '').trim()}
                            </a>
                          </p>
                        );
                      }
                      return (
                        <p key={i} className="text-slate-800 text-xs sm:text-sm leading-relaxed">{line}</p>
                      );
                    })}
                  </div>
                </div>

                {(card.cta || card.secondaryCta) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {card.cta && (
                      <a
                        href={card.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1A335E] text-[#F3DA90] hover:bg-[#0D1B2A] font-bold text-xs uppercase tracking-wider shadow-xs hover:gap-2.5 transition-all duration-300 no-underline"
                      >
                        {card.cta.label}
                        <ArrowRight size={13} />
                      </a>
                    )}
                    {card.secondaryCta && (
                      <a
                        href={card.secondaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF5EB] text-[#9A7010] border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#0D1B2A] font-bold text-xs uppercase tracking-wider shadow-xs hover:gap-2.5 transition-all duration-300 no-underline"
                      >
                        {card.secondaryCta.label}
                        <ArrowRight size={13} />
                      </a>
                    )}
                  </div>
                )}

                {!card.cta && (
                  <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] font-bold uppercase tracking-wider text-[#D6B97B]">
                    Available During Hours
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactInfoCards;
