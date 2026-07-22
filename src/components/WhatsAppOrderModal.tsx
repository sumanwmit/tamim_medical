import React, { useState } from 'react';
import { X, MessageSquare, PhoneCall, Upload, FileText, CheckCircle, AlertCircle, Clock, MapPin, User, Mail, Send } from 'lucide-react';
import { BUSINESS_DETAILS } from '../data/pharmacyData';
import { WhatsAppOrderData } from '../types';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledMedicine?: string;
}

export const WhatsAppOrderModal: React.FC<WhatsAppOrderModalProps> = ({
  isOpen,
  onClose,
  prefilledMedicine = ''
}) => {
  const [formData, setFormData] = useState<WhatsAppOrderData>({
    customerName: '',
    phone: '',
    email: '',
    address: 'Main Road, Belaganj',
    medicineRequired: prefilledMedicine,
    hasPrescription: 'No',
    prescriptionFileName: '',
    preferredDeliveryTime: 'Morning (8 AM - 12 PM)',
    notes: ''
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  React.useEffect(() => {
    if (prefilledMedicine) {
      setFormData((prev) => ({ ...prev, medicineRequired: prefilledMedicine }));
    }
  }, [prefilledMedicine]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setFormData((prev) => ({
        ...prev,
        hasPrescription: 'Yes',
        prescriptionFileName: file.name
      }));
    }
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName || !formData.phone || !formData.medicineRequired) {
      alert('Please fill in your Name, Phone Number, and Medicine Required.');
      return;
    }

    const formattedMessage = `Hello ${BUSINESS_DETAILS.name}
Medicine Order Request

Customer Name: ${formData.customerName}
Phone: ${formData.phone}
${formData.email ? `Email: ${formData.email}\n` : ''}Address: ${formData.address}
Medicine Required: ${formData.medicineRequired}
Prescription Attached: ${formData.hasPrescription}${formData.prescriptionFileName ? ` (${formData.prescriptionFileName})` : ''}
Preferred Delivery Time: ${formData.preferredDeliveryTime}
Message/Notes: ${formData.notes || 'None'}

Please confirm order details and stock availability. Thank you!`;

    const whatsappUrl = `https://wa.me/${BUSINESS_DETAILS.whatsappFormatted}?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-emerald-100 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/20">
                Direct WhatsApp Dispatch
              </span>
              <h3 className="text-xl font-bold mt-1">Quick WhatsApp Medicine Order</h3>
            </div>
          </div>
          <p className="text-xs text-emerald-100 mt-2">
            Send your prescription or medicine list directly to Tamim Medical Agency, Belaganj for fast delivery.
          </p>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSendWhatsApp} className="p-6 overflow-y-auto space-y-4 flex-1 text-slate-800 dark:text-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" /> Customer Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Mohammad Rahul"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-600" /> Mobile Phone *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 9341129901"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-600" /> Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="e.g. name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Preferred Delivery Time */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" /> Preferred Delivery Time
              </label>
              <select
                value={formData.preferredDeliveryTime}
                onChange={(e) => setFormData({ ...formData, preferredDeliveryTime: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="Urgent / As soon as possible">Urgent / As soon as possible</option>
                <option value="Morning (8 AM - 12 PM)">Morning (8 AM - 12 PM)</option>
                <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                <option value="Evening (4 PM - 9 PM)">Evening (4 PM - 9 PM)</option>
              </select>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Full Delivery Address *
            </label>
            <input
              type="text"
              required
              placeholder="House/Shop No., Landmark, Main Road, Belaganj, Bihar 804403"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Medicine Name / Required list */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-600" /> Medicine Name / Required Items *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Enter medicine names, quantities, strips, or brand preferences..."
              value={formData.medicineRequired}
              onChange={(e) => setFormData({ ...formData, medicineRequired: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Prescription Upload Option */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-emerald-600" /> Prescription Upload (Doctor Memo)
              </span>
              <span className="text-[10px] bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 px-2 py-0.5 rounded font-semibold">
                Recommended
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              Upload photo of prescription if ordering Schedule H / X medicines.
            </p>

            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-colors shadow-xs">
                <Upload className="w-3.5 h-3.5 text-emerald-600" />
                Select Photo/PDF
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {selectedFile ? (
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1.5 truncate">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span className="truncate">{selectedFile.name}</span>
                </div>
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">No file chosen (You can attach photo directly in WhatsApp chat too)</span>
              )}
            </div>
          </div>

          {/* Extra Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Additional Notes / Instructions
            </label>
            <input
              type="text"
              placeholder="e.g., Please bring change for ₹500 note, call before coming"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Submit Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95"
            >
              <Send className="w-4 h-4" />
              Send via WhatsApp
            </button>

            <a
              href={`tel:${BUSINESS_DETAILS.phone}`}
              className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              Call Now
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WhatsAppOrderModal;
