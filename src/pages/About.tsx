import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { ShieldCheck, ThermometerSnowflake, Award, Clock, Heart, Target, Eye, Compass, UserCheck, MessageSquare, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { BUSINESS_DETAILS, WHY_CHOOSE_US } from '../data/pharmacyData';

interface ContextType {
  openWhatsAppOrderModal: (medName?: string) => void;
}

export const About: React.FC = () => {
  const { openWhatsAppOrderModal } = useOutletContext<ContextType>();

  const milestones = [
    { year: '2015', title: 'Grand Establishment', desc: 'Opened retail medical agency counter on Main Road, Belaganj with full drug license registration.' },
    { year: '2018', title: 'Cold-Chain Refrigeration Unit', desc: 'Installed 24/7 power-backed pharmaceutical refrigerators for insulins, vaccines, and biologics.' },
    { year: '2021', title: 'Surgical & Diagnostic Expansion', desc: 'Expanded supply chain to include surgical dressings, BP monitors, and blood glucose meters.' },
    { year: '2024', title: 'WhatsApp Prescription Dispatch', desc: 'Pioneered instant WhatsApp prescription ordering and doorstep delivery across Belaganj.' }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 py-8 pb-16">
      <SEO
        title="About Us - Tamim Medical Agency, Belaganj"
        description="Learn about Tamim Medical Agency's decade-long legacy on Main Road, Belaganj, Bihar. 100% genuine medicines, certified cold-chain storage, and patient-first care."
      />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            About Our Agency
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">
            Serving Belaganj with Integrity & Genuine Care
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
            Learn about our story, mission, and unwavering commitment to healthcare quality at Main Road, Belaganj, Bihar 804403.
          </p>
        </div>
      </section>

      {/* Business Story & Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Our Journey
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Over a Decade of Trust in Genuine Medicine Supply
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Established in 2015, <strong>TAMIM MEDICAL AGENCY</strong> was founded with a singular objective: to ensure that every resident in Belaganj and surrounding rural areas of Bihar has immediate access to 100% genuine, unadulterated pharmaceutical formulations.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We source directly from licensed pharmaceutical companies and authorized distributors, completely bypassing intermediate unregulated channels. From essential chronic care medications to delicate insulins requiring cold storage, we uphold rigid quality compliance.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-bold text-slate-800 dark:text-slate-200">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">10,000+</p>
                <p className="text-slate-500 font-medium mt-0.5">Satisfied Customers</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-2xl font-black text-teal-600 dark:text-teal-400">100%</p>
                <p className="text-slate-500 font-medium mt-0.5">Genuine Drug Guarantee</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80"
                alt="Tamim Medical Agency Store Front"
                className="rounded-2xl shadow-md h-48 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
                alt="Health Devices Display"
                className="rounded-2xl shadow-md h-64 w-full object-cover"
              />
            </div>
            <div className="space-y-4 pt-6">
              <img
                src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80"
                alt="Medicine Shelves"
                className="rounded-2xl shadow-md h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80"
                alt="Insulin Refrigerator"
                className="rounded-2xl shadow-md h-48 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="bg-slate-100 dark:bg-slate-900/60 py-16 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Our Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Mission, Vision & Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                To provide genuine, high-potency medicines, surgical supplies, and health monitoring equipment to every patient in Belaganj at affordable prices, supported by compassionate pharmacist guidance.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                To remain Belaganj's undisputed healthcare retail beacon, setting benchmark standards in drug storage integrity, cold-chain maintenance, and digital convenience.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Core Values</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Authenticity without compromise, patient confidentiality, continuous cold-chain monitoring, transparent pricing, and rapid community response.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Owner / Lead Pharmacist Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-800">
          <div className="lg:col-span-4 text-center">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-emerald-500 shadow-xl mb-4">
              <img
                src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=400&q=80"
                alt="Lead Pharmacist Tamim Medical Agency"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-white">Chief Pharmacist & Management</h3>
            <p className="text-xs text-emerald-300">Tamim Medical Agency, Belaganj</p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Message from Store Management
            </span>
            <h2 className="text-xl sm:text-2xl font-bold">
              "Your Health & Peace of Mind Are Our Highest Priority"
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
              "In rural and semi-urban healthcare, medicine authenticity is life-saving. When a family member takes insulin or an antibiotic, they trust us with their life. That is why at Tamim Medical Agency, we never compromise on direct pharmaceutical sourcing or refrigeration. Whether you visit our counter on Main Road, Belaganj or message us on WhatsApp, you receive 100% genuine products every single time."
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold text-emerald-300">
              <span>DL No: {BUSINESS_DETAILS.dlNumber}</span>
              <span>•</span>
              <span>GSTIN: {BUSINESS_DETAILS.gstNumber}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Store Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Our Journey
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Key Milestones in Belaganj
          </h2>
        </div>

        <div className="relative border-l-2 border-emerald-500 ml-4 sm:ml-8 space-y-8 pl-6">
          {milestones.map((m, i) => (
            <div key={i} className="relative group">
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-600 border-4 border-white dark:border-slate-900 group-hover:scale-125 transition-transform"></div>
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 rounded-md">
                {m.year}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                {m.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-slate-900 text-white p-8 sm:p-12 rounded-3xl space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold">Have Questions or Need Prescription Verification?</h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Get in touch with our friendly team on Main Road, Belaganj or send your prescription directly over WhatsApp.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => openWhatsAppOrderModal()}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp Order
            </button>
            <a
              href={`tel:${BUSINESS_DETAILS.phone}`}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-emerald-400" /> Call {BUSINESS_DETAILS.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
