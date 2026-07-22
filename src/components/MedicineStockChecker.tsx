import React, { useState, useMemo } from 'react';
import medicineStockData from '../data/medicineStock.json';
import { MedicineItem } from '../types';
import { Search, CheckCircle2, AlertTriangle, XCircle, ShoppingBag, Filter, ShieldCheck, RefreshCw } from 'lucide-react';
import { BUSINESS_DETAILS } from '../data/pharmacyData';

interface MedicineStockCheckerProps {
  onOrderClick?: (medicineName: string) => void;
  compact?: boolean;
}

export const MedicineStockChecker: React.FC<MedicineStockCheckerProps> = ({ onOrderClick, compact = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStockStatus, setSelectedStockStatus] = useState<string>('All');

  const medicines = medicineStockData as MedicineItem[];

  const categories = useMemo(() => {
    const set = new Set(medicines.map((m) => m.category));
    return ['All', ...Array.from(set)];
  }, [medicines]);

  const filteredMedicines = useMemo(() => {
    return medicines.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesStatus = selectedStockStatus === 'All' || item.status === selectedStockStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [medicines, searchTerm, selectedCategory, selectedStockStatus]);

  const handleWhatsAppOrder = (medName: string, brand: string) => {
    if (onOrderClick) {
      onOrderClick(medName);
    } else {
      const text = `Hello ${BUSINESS_DETAILS.name},\nI checked your online stock inventory and want to inquire/order:\n💊 *Medicine:* ${medName}\n🏷️ *Brand:* ${brand}\n\nPlease confirm availability and total price for delivery to my address.`;
      const url = `https://wa.me/${BUSINESS_DETAILS.whatsappFormatted}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    }
  };

  const getStatusBadge = (status: MedicineItem['status']) => {
    switch (status) {
      case 'Available':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Available
          </span>
        );
      case 'Limited Stock':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            <AlertTriangle className="w-3.5 h-3.5" />
            Limited Stock
          </span>
        );
      case 'Out of Stock':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
            <XCircle className="w-3.5 h-3.5" />
            Out of Stock
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 lg:p-8 transition-colors">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-2 border border-emerald-200 dark:border-emerald-900">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Live Store Inventory Checker
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Medicine Stock & Price Search
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Instant check for genuine medicines, health devices, and baby care items at Tamim Medical Agency, Belaganj.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Need custom or unlisted medicines? Send your prescription on WhatsApp for direct stock inquiry.</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            id="medicine-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medicine name (e.g., Dolo, Pan D, Insulin, Telma, Cerelac)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0A8F6A] transition-all text-sm sm:text-base"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pills */}
        {!compact && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full md:w-auto">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 shrink-0">
                <Filter className="w-3.5 h-3.5" /> Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
              {['All', 'Available', 'Limited Stock', 'Out of Stock'].map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStockStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    selectedStockStatus === st
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Showing <strong className="text-slate-900 dark:text-slate-200">{filteredMedicines.length}</strong> items in stock database
        </span>
        {compact && (
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            Search 20+ essentials live
          </span>
        )}
      </div>

      {/* Medicine Grid/Table */}
      <div className="mt-4">
        {filteredMedicines.length === 0 ? (
          <div className="text-center py-12 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">No matching medicine found</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1 mb-4">
              We stock over 5,000+ prescription formulations at our store on Main Road, Belaganj. Send us a quick WhatsApp photo of your medicine or doctor prescription.
            </p>
            <button
              onClick={() => handleWhatsAppOrder(searchTerm || 'Unlisted Medicine', 'General Inquiry')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-md transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Inquire via WhatsApp Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMedicines.map((med) => (
              <div
                key={med.id}
                className="group relative bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 rounded-xl p-4 border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-300 dark:hover:border-emerald-600/50 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950/80 px-2 py-0.5 rounded">
                        {med.category}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {med.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                        Brand / Mfg: <span className="text-slate-700 dark:text-slate-300 font-semibold">{med.brand}</span>
                      </p>
                    </div>
                    {getStatusBadge(med.status)}
                  </div>

                  {med.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                      {med.description}
                    </p>
                  )}
                </div>

                {/* Bottom Row Details & Action */}
                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-slate-400 dark:text-slate-500 line-through">
                        MRP: ₹{med.mrp.toFixed(2)}
                      </span>
                      <span className="text-base font-extrabold text-emerald-700 dark:text-emerald-400">
                        ₹{(med.discountPrice || med.mrp).toFixed(2)}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>Form: <strong className="text-slate-700 dark:text-slate-300">{med.dosageForm || 'Tablet'}</strong></span>
                      <span>•</span>
                      <span>Exp: <strong className="text-slate-700 dark:text-slate-300">{med.expiry}</strong></span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleWhatsAppOrder(med.name, med.brand)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all hover:scale-105 active:scale-95"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Order / Inquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineStockChecker;
