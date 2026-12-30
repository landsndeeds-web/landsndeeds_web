import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare, CheckCircle2, MapPin, ChevronDown } from 'lucide-react';
import { sendFormEmail } from '../utils/sendFormEmail';

const serviceOptions = [
  'Property - Legal Services',
  'Consultation',
  '360 Degree Due Diligence',
  'End to End - Registration Process',
  'Digital Survey',
  'Land Clearance and Approvals',
  'Buy / Sell / Lease Property',
  'Other',
];

const validateField = (name, value) => {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Full Name must be filled out.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      if (trimmed.length > 50) return 'Full name cannot exceed 50 characters.';
      if (!/^[a-zA-Z\s.]+$/.test(trimmed)) return 'Please enter a valid name (letters and spaces only).';
      return '';
    case 'phone': {
      if (!trimmed) return 'Mobile Number must be filled out.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length !== 10) return 'Please enter a valid 10-digit mobile number.';
      return '';
    }
    case 'email':
      if (!trimmed) return 'Email Address must be filled out.';
      if (trimmed.length > 100) return 'Email address cannot exceed 100 characters.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'service':
      if (!trimmed) return 'Service Interested In must be selected.';
      return '';
    case 'message':
      if (!trimmed) return 'Your Message must be filled out.';
      if (trimmed.length < 10) return 'Message must be at least 10 characters.';
      if (trimmed.length > 1000) return 'Message cannot exceed 1000 characters.';
      return '';
    default:
      return '';
  }
};

const ContactFormSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: validateField('name', form.name),
      phone: validateField('phone', form.phone),
      email: validateField('email', form.email),
      service: validateField('service', form.service),
      message: validateField('message', form.message),
    };
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setIsSending(true);
    try {
      await sendFormEmail(`New Contact Inquiry: ${form.service}`, {
        'Full Name': form.name,
        'Mobile Number': form.phone,
        'Email Address': form.email,
        'Service Interested In': form.service,
        Message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="py-10 md:py-14 bg-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#1A335E]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

          {/* ─── Left: Info Panel ─── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A335E]/5 text-[#D6B97B] font-bold tracking-widest uppercase text-xs">
                <MessageSquare size={14} />
                Send a Message
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#1A335E] leading-tight">
                For More Details, <span className="gold-gradient">Contact Us!</span>
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed">
                Whether you need a legal opinion, due diligence report, registration assistance, or property consultation — our experts are ready to guide you at every step.
              </p>
            </div>

            {/* Contact Quick Info */}
            <div className="bg-slate-50 rounded-2xl border border-gray-200/80 p-5 sm:p-6 space-y-4">
              {[
                { icon: MapPin, title: 'Coimbatore Office', body: '42, West Club Road, Race Course, Coimbatore - 641018.' },
                { icon: MapPin, title: 'Bangalore Office', body: 'X204, Concorde Silicon Valley, Neeladiri Road, Electronic City phase I, Bangalore - 560100.' },
                { icon: Phone, title: 'Phone Numbers', body: '0422-4359777 | +91 70105 92827 | +91 99449 92530' },
                { icon: Mail, title: 'Email Address', body: 'landsndeeds@gmail.com' },
              ].map(({ icon: Icon, title, body }, i) => (
                <div key={i} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#1A335E]/10 flex items-center justify-center text-[#1A335E] shrink-0 mt-0.5">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-[#D6B97B] font-bold text-[11px] uppercase tracking-wider">{title}</p>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mt-0.5">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden border border-gray-200/80 shadow-sm h-44 sm:h-52">
              <iframe
                title="Lands N Deeds Location"
                src="https://www.google.com/maps?q=Landsndeeds,+42,+W+Club+Rd,+Race+Course,+Gopalapuram,+Coimbatore,+Tamil+Nadu+641018&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* ─── Right: Contact Form ─── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex"
          >
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-lg p-6 sm:p-8 md:p-10 w-full h-full flex flex-col justify-between">
              <div className="mb-6 space-y-1">
                <h3 className="text-xl sm:text-2xl font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#1A335E]">Send Us a Message</h3>
                <p className="text-gray-500 text-sm">Fill in the form below and our team will respond within 24 hours.</p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-3 py-14 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#D6B97B]/20 flex items-center justify-center">
                    <CheckCircle2 size={32} className="text-[#D6B97B]" />
                  </div>
                  <h4 className="text-xl font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#1A335E]">Message Received!</h4>
                  <p className="text-gray-500 text-sm max-w-xs">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }); }}
                    className="mt-2 text-xs font-bold uppercase tracking-wider text-[#D6B97B] hover:text-[#1A335E] transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 flex-1 flex flex-col justify-between">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                      <User size={12} className="text-[#D6B97B]" /> Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      minLength={2}
                      maxLength={50}
                      required
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Rajesh Kumar"
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                          : 'border-gray-200 focus:ring-[#D6B97B]/50 focus:border-[#D6B97B]'
                      }`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Phone size={12} className="text-[#D6B97B]" /> Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      minLength={10}
                      maxLength={10}
                      required
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. 9876543210"
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                          : 'border-gray-200 focus:ring-[#D6B97B]/50 focus:border-[#D6B97B]'
                      }`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Mail size={12} className="text-[#D6B97B]" /> Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={100}
                      required
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. rajesh.kumar@example.com"
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                          : 'border-gray-200 focus:ring-[#D6B97B]/50 focus:border-[#D6B97B]'
                      }`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Service Interested In */}
                  <div className="space-y-1.5">
                    <label htmlFor="service" className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                      <ChevronDown size={12} className="text-[#D6B97B]" /> Service Interested In <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 transition-all appearance-none ${
                        errors.service
                          ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                          : 'border-gray-200 focus:ring-[#D6B97B]/50 focus:border-[#D6B97B]'
                      }`}
                    >
                      <option value="">— Select a service —</option>
                      {serviceOptions.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 flex-1 flex flex-col">
                    <label htmlFor="message" className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare size={12} className="text-[#D6B97B]" /> Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      minLength={10}
                      maxLength={1000}
                      required
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Describe your property requirement, location, or query (min 10 characters)..."
                      className={`w-full flex-1 px-4 py-3 bg-slate-50 border rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.message
                          ? 'border-red-500 focus:ring-red-200 focus:border-red-500'
                          : 'border-gray-200 focus:ring-[#D6B97B]/50 focus:border-[#D6B97B]'
                      }`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full group flex items-center justify-center gap-2.5 bg-[#1A335E] hover:bg-[#0D1B2A] text-white px-6 py-3.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-lg shadow-[#1A335E]/20"
                  >
                    Send Message
                    <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </button>

                  <p className="text-center text-gray-400 text-[11px]">
                    We will respond within 24 hours. Your information is kept confidential.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
