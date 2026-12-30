import { useState, useEffect } from 'react';
import { Scale, ShieldCheck, Users, Calendar, CheckCircle2, Send } from 'lucide-react';
import { sendFormEmail } from '../utils/sendFormEmail';

const appointmentServices = [
  {
    id: 'legal-services',
    title: 'Legal Services',
    icon: Scale,
    description:
      'Watertight legal opinions, 30+ years title search, document drafting & vetting, Patta/Chitta validation, and civil court litigation checks by senior Advocates.',
    highlights: [
      '30+ Years Title Search & Legal Opinion',
      'Sale Deed, POA & Agreement Drafting',
      'Revenue, Patta & Court Stay Inspection',
    ],
  },
  {
    id: 'due-diligence',
    title: 'Due Diligence',
    icon: ShieldCheck,
    description:
      'Comprehensive 360-degree property verification covering encumbrance certificates, parent deeds, FMB sketches, and Tamil Nadu Revenue Department records.',
    highlights: [
      'Encumbrance Certificate (EC) Audit',
      'Parent Deed & Link Document Tracing',
      'FMB Sketch & TSLR Boundary Checks',
    ],
  },
  {
    id: 'meet-advisory-team',
    title: 'Meet Full Advisory Team',
    icon: Users,
    description:
      'Direct consultation with our unified panel of retired IAS, IRS, DRO officers, and senior High Court Advocates for high-value or complex land transactions.',
    highlights: [
      'Retired IAS, IRS & DRO Guidance',
      'Senior High Court Advocate Panel',
      'Institutional & Land Bank Advisory',
    ],
  },
  {
    id: 'book-consultation',
    title: 'Book Consultation Session',
    icon: Calendar,
    description:
      'One-on-one strategic property advisory for buying, selling, leasing, or resolving land clearance, DTCP/RERA approvals, and registration queries.',
    highlights: [
      'Buy, Sell & Lease Strategy',
      'DTCP, RERA & Land Clearance Advice',
      'End-to-End Registration Planning',
    ],
  },
];

const Appointment = () => {
  const [selectedService, setSelectedService] = useState(appointmentServices[0].title);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Book an Appointment | Lands N Deeds';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendFormEmail(`New Appointment Request: ${selectedService}`, {
        Service: selectedService,
        'Full Name': formData.name,
        'Phone Number': formData.phone,
        'Email Address': formData.email || 'Not provided',
        'Preferred Date': formData.preferredDate,
        'Preferred Time': formData.preferredTime || 'Not provided',
        Notes: formData.message || 'None',
      });
    } catch (err) {
      console.error(err);
    }
    setSubmitted(true);
  };

  return (
    <main className="pt-20 bg-slate-50 min-h-screen">
      {/* Blue Gradient Hero Banner matching Services/About/Contact */}
      <section className="py-12 md:py-16 luxury-gradient-bg relative overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center space-y-4">
          <span className="text-[#D6B97B] font-bold tracking-[0.3em] uppercase text-xs block">
            Schedule a Session
          </span>
          <h1 className="text-4xl md:text-6xl font-['Plus_Jakarta_Sans',sans-serif] font-black gold-gradient pb-1">
            Book an Appointment
          </h1>
          <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Select one of our four specialized advisory services below and submit the common appointment form. Our team will confirm your slot promptly.
          </p>
        </div>
      </section>

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        {/* 4 Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {appointmentServices.map((service) => {
            const Icon = service.icon;
            const isSelected = selectedService === service.title;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => {
                  setSelectedService(service.title);
                  setSubmitted(false);
                }}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-3 ${
                  isSelected
                    ? 'bg-[#0D1B2A] text-white border-[#D4AF37] shadow-xl'
                    : 'bg-white text-[#0D1B2A] border-slate-200 hover:border-[#D4AF37] hover:shadow-md'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#D4AF37]/20 text-[#F3DA90]' : 'bg-[#1A335E]/10 text-[#1A335E]'
                  }`}
                >
                  <Icon size={20} />
                </div>
                <h2 className={`font-['Plus_Jakarta_Sans',sans-serif] font-bold text-base ${isSelected ? '!text-white' : 'text-[#0D1B2A]'}`}>
                  {service.title}
                </h2>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {service.description}
                </p>
                <ul className="space-y-1.5 pt-1 mt-auto">
                  {service.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className={`text-[11px] flex items-center gap-1.5 ${
                        isSelected ? 'text-[#F3DA90]' : 'text-slate-600'
                      }`}
                    >
                      <CheckCircle2 size={12} className="shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Common Appointment Form */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 size={44} className="text-emerald-600 mx-auto" />
              <h3 className="text-2xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#0D1B2A]">
                Appointment Request Received
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#0D1B2A]">{formData.name}</span>. Your request for{' '}
                <span className="font-semibold text-[#B8860B]">{selectedService}</span> has been noted. We will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    preferredDate: '',
                    preferredTime: '',
                    message: '',
                  });
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#1A335E] text-[#F3DA90] font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-[#0D1B2A] transition-colors"
              >
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-[#0D1B2A]">
                  Appointment Details
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Common booking form for all four advisory &amp; verification services
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Selected Service
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#0D1B2A] focus:outline-none focus:border-[#D4AF37]"
                >
                  {appointmentServices.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Notes / Property Details
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Briefly describe your requirement..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#F3DA90] via-[#E5C378] to-[#D4AF37] text-[#0D1B2A] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Send size={14} />
                <span>Confirm Appointment</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};

export default Appointment;
