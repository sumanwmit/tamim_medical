import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Pill, HeartPulse, ThermometerSnowflake, Activity, Baby, ShieldCheck, ShoppingBag, MessageSquare, PhoneCall, CheckCircle2, Search, ArrowDown } from 'lucide-react';
import SEO from '../components/SEO';
import MedicineStockChecker from '../components/MedicineStockChecker';
import { SERVICES_LIST, BUSINESS_DETAILS } from '../data/pharmacyData';

interface ContextType {
  openWhatsAppOrderModal: (medName?: string) => void;
}

export const Services: React.FC = () => {
  const { openWhatsAppOrderModal } = useOutletContext<ContextType>();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const scrollToStockChecker = () => {
    const el = document.getElementById('stock-checker-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const serviceCategories = [
    { id: 'all', name: 'All Categories' },
    { id: 'prescription', name: 'Prescription Medicines' },
    { id: 'otc', name: 'OTC Medicines & First Aid' },
    { id: 'cold-chain', name: 'Cold-Chain Insulin & Vaccines' },
    { id: 'health-devices', name: 'Health Devices & BP Monitors' },
    { id: 'baby-care', name: 'Baby Care & Nutrition' },
    { id: 'surgical-supplies', name: 'Surgical & Hospital Supplies' }
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter((s) => s.id === selectedCategory);

  return (
    <div className="space-y-16 lg:space-y-24 py-8 pb-16">
      <SEO
        title="Services & Products - Tamim Medical Agency, Belaganj"
        description="Browse prescription drugs, cold-chain insulins, baby care, surgical dressings, and digital health devices at Tamim Medical Agency on Main Road, Belaganj."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            Healthcare Offerings
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">
            Comprehensive Pharmacy Services & Products
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Detailed breakdown of our certified prescription formulations, cold-chain refrigeration, surgical supplies, and interactive stock checker.
          </p>

          <div className="pt-2">
            <button
              onClick={scrollToStockChecker}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
            >
              <Search className="w-4 h-4" />
              <span>Search Live Medicine Inventory Below</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none justify-start lg:justify-center">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  {service.id === 'prescription' && <Pill className="w-7 h-7" />}
                  {service.id === 'otc' && <HeartPulse className="w-7 h-7" />}
                  {service.id === 'cold-chain' && <ThermometerSnowflake className="w-7 h-7" />}
                  {service.id === 'health-devices' && <Activity className="w-7 h-7" />}
                  {service.id === 'baby-care' && <Baby className="w-7 h-7" />}
                  {service.id === 'surgical-supplies' && <ShieldCheck className="w-7 h-7" />}
                </div>

                <div>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-md">
                    {service.itemCount}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                    {service.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Featured Items List */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Popular Items Stocked:
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {service.featuredItems.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => openWhatsAppOrderModal(service.title)}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Inquire / Order Category
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXCLUSIVE FEATURE: MEDICINE STOCK CHECKER SECTION */}
      <section id="stock-checker-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MedicineStockChecker onOrderClick={(medName) => openWhatsAppOrderModal(medName)} compact={false} />
      </section>

      {/* Cold Storage & Quality Guarantee Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Preserving Potency
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Dedicated Cold Chain Storage for Insulin & Biological Serums
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Biological products, anti-rabies vaccines, tetanus immunoglobulins, and human insulins lose potency if exposed to ambient Bihar heat. Our store on Main Road, Belaganj operates 24/7 temperature monitoring (2°C to 8°C) with continuous generator backup.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              onClick={() => openWhatsAppOrderModal('Cold-Chain Insulin Order')}
              className="py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-xl flex items-center justify-center gap-2"
            >
              <ThermometerSnowflake className="w-4 h-4" />
              Order Cold-Chain Insulin
            </button>
            <a
              href={`tel:${BUSINESS_DETAILS.phone}`}
              className="py-3.5 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              Call Store Counter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
