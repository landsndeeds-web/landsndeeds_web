import { useState, useEffect } from 'react';
import { CheckCircle2, Send, Building2, ShoppingBag, Wrench } from 'lucide-react';
import { sendFormEmail } from '../utils/sendFormEmail';

const TABS = [
  { id: 'sell', label: 'Sell', icon: Building2 },
  { id: 'buy', label: 'Buy', icon: ShoppingBag },
  { id: 'maintenance', label: 'Property Maintenance', icon: Wrench },
];

const formatBudget = (val) => {
  const num = Number(val);
  if (num < 100) return `${num} L`;
  const crores = (num / 100).toFixed(1).replace(/\.0$/, '');
  return `${crores} C`;
};

const Registration = () => {
  const [activeTab, setActiveTab] = useState('sell');
  const [submitted, setSubmitted] = useState(false);

  const [sellData, setSellData] = useState({
    ownerName: '',
    contactNumber: '',
    address: '',
    email: '',
    isSeller: false,
    intendToSell: '',
    location: '',
    classification: '',
    extentArea: '',
    expectedPrice: 20,
    yearOfConstruction: '',
    litigationPending: '',
    declaration: false,
  });

  const [buyData, setBuyData] = useState({
    name: '',
    currentAddress: '',
    mobileNumber: '',
    email: '',
    intendToBuy: '',
    extentArea: '',
    classification: '',
    buildingType: '',
    buildingTypeOther: '',
    preferableLocation: '',
    purposeOfBuying: '',
    otherDetails: '',
    budget: 20,
    declaration: false,
  });

  const [maintenanceData, setMaintenanceData] = useState({
    ownerName: '',
    contactNumber: '',
    email: '',
    currentAddress: '',
    propertyType: '',
    propertyLocation: '',
    extentArea: '',
    maintenanceType: '',
    frequency: '',
    additionalRequirements: '',
    declaration: false,
  });

  useEffect(() => {
    document.title = 'Property Registration | Lands N Deeds';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tabLabel = TABS.find((t) => t.id === activeTab)?.label || activeTab;
    const payload =
      activeTab === 'sell'
        ? { ...sellData, expectedPrice: formatBudget(sellData.expectedPrice) }
        : activeTab === 'buy'
          ? { ...buyData, budget: formatBudget(buyData.budget) }
          : maintenanceData;
    try {
      await sendFormEmail(`New Property Registration (${tabLabel})`, payload);
    } catch (err) {
      console.error(err);
    }
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0D1B2A] focus:outline-none focus:border-[#D4AF37] transition-colors';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';
  const sectionTitleClass =
    'text-sm font-black uppercase tracking-wider text-[#1A335E] border-b border-slate-200 pb-2 mb-4';

  return (
    <main className="pt-20 bg-slate-50 min-h-screen">
      {/* Hero Banner */}
      <section className="py-10 md:py-14 luxury-gradient-bg relative overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center space-y-3">
          <span className="text-[#D6B97B] font-bold tracking-[0.3em] uppercase text-xs block">
            Property Registration
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-['Plus_Jakarta_Sans',sans-serif] font-black gold-gradient pb-1">
            Register Your Property Requirement
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Choose Sell, Buy, or Property Maintenance below and submit your details in one unified form.
          </p>
        </div>
      </section>

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* 3 Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSubmitted(false);
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-t-2xl text-xs sm:text-sm font-bold tracking-wide transition-all cursor-pointer border border-b-0 ${
                  isActive
                    ? 'bg-white text-[#1A335E] border-slate-200 shadow-xs'
                    : 'bg-slate-200/70 text-slate-600 border-transparent hover:bg-slate-200'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-[#B8860B]' : ''} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Unified Form Card */}
        <div className="bg-white rounded-b-3xl rounded-tr-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-slate-200">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-['Plus_Jakarta_Sans',sans-serif] font-black text-[#0D1B2A]">
                Registration Submitted Successfully
              </h2>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you for submitting your{' '}
                <span className="font-bold text-[#B8860B]">
                  {TABS.find((t) => t.id === activeTab)?.label}
                </span>{' '}
                details. Our team will review and reach out to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full bg-[#1A335E] text-[#F3DA90] font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-[#0D1B2A] transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <p className="text-xs font-semibold text-rose-600">
                * Denotes Compulsory filling up / giving Details.
              </p>

              {/* ================= SELL FORM ================= */}
              {activeTab === 'sell' && (
                <>
                  <div>
                    <h2 className={sectionTitleClass}>Personal Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Name of the Property Owner (Land/Building) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={sellData.ownerName}
                          onChange={(e) => setSellData({ ...sellData, ownerName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Contact Number <span className="text-rose-500">*</span>
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                            🇮🇳 +91
                          </span>
                          <input
                            type="tel"
                            required
                            value={sellData.contactNumber}
                            onChange={(e) => setSellData({ ...sellData, contactNumber: e.target.value })}
                            placeholder="98765 43210"
                            className={`${inputClass} rounded-l-none`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Address with Pin-code <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={sellData.address}
                          onChange={(e) => setSellData({ ...sellData, address: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Mail ID</label>
                        <input
                          type="email"
                          value={sellData.email}
                          onChange={(e) => setSellData({ ...sellData, email: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <label className="inline-flex items-center gap-2 mt-3 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sellData.isSeller}
                        onChange={(e) => setSellData({ ...sellData, isSeller: e.target.checked })}
                        className="rounded border-slate-300"
                      />
                      <span>If you are a seller?</span>
                    </label>
                  </div>

                  <div>
                    <h2 className={sectionTitleClass}>Property Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Intend to sell <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={sellData.intendToSell}
                          onChange={(e) => setSellData({ ...sellData, intendToSell: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Land">Land</option>
                          <option value="Building">Building</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Location <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={sellData.location}
                          onChange={(e) => setSellData({ ...sellData, location: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Extent/Area <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={sellData.extentArea}
                          onChange={(e) => setSellData({ ...sellData, extentArea: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Classification <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={sellData.classification}
                          onChange={(e) => setSellData({ ...sellData, classification: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Agri">Agri</option>
                          <option value="Industrial">Industrial</option>
                          <option value="Residential">Residential</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Year of Construction</label>
                        <input
                          type="text"
                          value={sellData.yearOfConstruction}
                          onChange={(e) => setSellData({ ...sellData, yearOfConstruction: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Expected Price (Lacks/Crore) <span className="text-rose-500">*</span>
                        </label>
                        <div className="pt-1">
                          <div className="flex justify-between text-xs font-bold text-[#1A335E] mb-1">
                            <span className="px-2 py-0.5 rounded bg-[#1A335E] text-white">
                              {formatBudget(sellData.expectedPrice)}
                            </span>
                            <span className="text-slate-500">10 C</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="1000"
                            step="10"
                            value={sellData.expectedPrice}
                            onChange={(e) => setSellData({ ...sellData, expectedPrice: e.target.value })}
                            className="w-full accent-[#1A335E]"
                          />
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>10 L</span>
                            <span>5 C</span>
                            <span>10 C</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Any Litigation Pending <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={sellData.litigationPending}
                          onChange={(e) => setSellData({ ...sellData, litigationPending: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Photo / Short Video of the Property <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="file"
                          required
                          accept="image/*,video/*"
                          className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-slate-200 file:text-xs file:font-semibold file:bg-slate-50 file:text-[#0D1B2A] hover:file:bg-slate-100"
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 mt-5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={sellData.declaration}
                        onChange={(e) => setSellData({ ...sellData, declaration: e.target.checked })}
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span>
                        I hereby declare that there is no litigation pending over this property and so for I didn&apos;t approach any other agency or broker or person or selling the above property.
                      </span>
                    </label>
                  </div>
                </>
              )}

              {/* ================= BUY FORM ================= */}
              {activeTab === 'buy' && (
                <>
                  <div>
                    <h2 className={sectionTitleClass}>Personal Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={buyData.name}
                          onChange={(e) => setBuyData({ ...buyData, name: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          ID proof with photo <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="file"
                          required
                          accept="image/*,.pdf"
                          className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-slate-200 file:text-xs file:font-semibold file:bg-slate-50 file:text-[#0D1B2A] hover:file:bg-slate-100"
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Current Address <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={buyData.currentAddress}
                          onChange={(e) => setBuyData({ ...buyData, currentAddress: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className={labelClass}>
                            Mobile Number <span className="text-rose-500">*</span>
                          </label>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                              🇮🇳 +91
                            </span>
                            <input
                              type="tel"
                              required
                              value={buyData.mobileNumber}
                              onChange={(e) => setBuyData({ ...buyData, mobileNumber: e.target.value })}
                              placeholder="98765 43210"
                              className={`${inputClass} rounded-l-none`}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelClass}>Mail ID</label>
                          <input
                            type="email"
                            value={buyData.email}
                            onChange={(e) => setBuyData({ ...buyData, email: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className={sectionTitleClass}>Property Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Intend to buy <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={buyData.intendToBuy}
                          onChange={(e) => setBuyData({ ...buyData, intendToBuy: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Land">Land</option>
                          <option value="Building">Building</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Extent of the land / Approximate area of the building <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={buyData.extentArea}
                          onChange={(e) => setBuyData({ ...buyData, extentArea: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Classification <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={buyData.classification}
                          onChange={(e) => setBuyData({ ...buyData, classification: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Agri">Agri</option>
                          <option value="Industrial">Industrial</option>
                          <option value="Residential">Residential</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Type of building <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={buyData.buildingType}
                          onChange={(e) => setBuyData({ ...buyData, buildingType: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Residence">Residence</option>
                          <option value="Shop">Shop</option>
                          <option value="Showroom">Showroom</option>
                          <option value="Industrial">Industrial</option>
                          <option value="Others">Others</option>
                        </select>
                        {buyData.buildingType === 'Others' && (
                          <input
                            type="text"
                            placeholder="Please specify building type"
                            value={buyData.buildingTypeOther}
                            onChange={(e) => setBuyData({ ...buyData, buildingTypeOther: e.target.value })}
                            className={`${inputClass} mt-2`}
                          />
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>
                          Preferable Location / Location of the building <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={buyData.preferableLocation}
                          onChange={(e) => setBuyData({ ...buyData, preferableLocation: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Purpose of buying <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={buyData.purposeOfBuying}
                          onChange={(e) => setBuyData({ ...buyData, purposeOfBuying: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Any other details</label>
                        <textarea
                          rows={3}
                          value={buyData.otherDetails}
                          onChange={(e) => setBuyData({ ...buyData, otherDetails: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>
                          Budget (Lacks/Crore) <span className="text-rose-500">*</span>
                        </label>
                        <div className="pt-1 max-w-md">
                          <div className="flex justify-between text-xs font-bold text-[#1A335E] mb-1">
                            <span className="px-2 py-0.5 rounded bg-[#1A335E] text-white">
                              {formatBudget(buyData.budget)}
                            </span>
                            <span className="text-slate-500">10 C</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="1000"
                            step="10"
                            value={buyData.budget}
                            onChange={(e) => setBuyData({ ...buyData, budget: e.target.value })}
                            className="w-full accent-[#1A335E]"
                          />
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>10 L</span>
                            <span>5 C</span>
                            <span>10 C</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 mt-5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={buyData.declaration}
                        onChange={(e) => setBuyData({ ...buyData, declaration: e.target.checked })}
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span>
                        I declare that, I did not give any mandate to any agency or broker or a person, for the afore desired purchase.
                      </span>
                    </label>
                  </div>
                </>
              )}

              {/* ================= PROPERTY MAINTENANCE FORM ================= */}
              {activeTab === 'maintenance' && (
                <>
                  <div>
                    <h2 className={sectionTitleClass}>Personal Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Owner Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={maintenanceData.ownerName}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, ownerName: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Contact Number <span className="text-rose-500">*</span>
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                            🇮🇳 +91
                          </span>
                          <input
                            type="tel"
                            required
                            value={maintenanceData.contactNumber}
                            onChange={(e) => setMaintenanceData({ ...maintenanceData, contactNumber: e.target.value })}
                            placeholder="98765 43210"
                            className={`${inputClass} rounded-l-none`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Current Address <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          required
                          value={maintenanceData.currentAddress}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, currentAddress: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Mail ID</label>
                        <input
                          type="email"
                          value={maintenanceData.email}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, email: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className={sectionTitleClass}>Property &amp; Maintenance Details</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass}>
                          Property Type <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={maintenanceData.propertyType}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, propertyType: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Land">Land</option>
                          <option value="Individual House">Individual House</option>
                          <option value="Apartment">Apartment</option>
                          <option value="Villa">Villa</option>
                          <option value="Commercial Building">Commercial Building</option>
                          <option value="Agricultural Land">Agricultural Land</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Property Location <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={maintenanceData.propertyLocation}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, propertyLocation: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Extent / Area <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={maintenanceData.extentArea}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, extentArea: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>
                          Maintenance Type <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={maintenanceData.maintenanceType}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, maintenanceType: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Regular Caretaking & Security">Regular Caretaking &amp; Security</option>
                          <option value="Fencing & Boundary Maintenance">Fencing &amp; Boundary Maintenance</option>
                          <option value="Weed Clearing & Landscaping">Weed Clearing &amp; Landscaping</option>
                          <option value="Tenant & Rental Management">Tenant &amp; Rental Management</option>
                          <option value="Tax & Utility Bill Management">Tax &amp; Utility Bill Management</option>
                          <option value="Complete End-to-End Maintenance">Complete End-to-End Maintenance</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>
                          Service Frequency <span className="text-rose-500">*</span>
                        </label>
                        <select
                          required
                          value={maintenanceData.frequency}
                          onChange={(e) => setMaintenanceData({ ...maintenanceData, frequency: e.target.value })}
                          className={inputClass}
                        >
                          <option value="">—Please choose an option—</option>
                          <option value="Monthly">Monthly</option>
                          <option value="Quarterly">Quarterly</option>
                          <option value="Half-Yearly">Half-Yearly</option>
                          <option value="Yearly">Yearly</option>
                          <option value="One-Time">One-Time</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelClass}>Additional Requirements</label>
                        <textarea
                          rows={3}
                          value={maintenanceData.additionalRequirements}
                          onChange={(e) =>
                            setMaintenanceData({ ...maintenanceData, additionalRequirements: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 mt-5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={maintenanceData.declaration}
                        onChange={(e) => setMaintenanceData({ ...maintenanceData, declaration: e.target.checked })}
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span>
                        I hereby declare that the above property details are accurate and I am the authorized owner/representative requesting maintenance services.
                      </span>
                    </label>
                  </div>
                </>
              )}

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#1A335E] to-[#0D1B2A] text-[#F3DA90] font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <Send size={14} />
                  <span>Submit</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};

export default Registration;
