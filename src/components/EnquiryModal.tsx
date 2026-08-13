import React, { useState, useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { sendContactEnquiry } from '../lib/api';
import { X, Send, CheckCircle2 } from 'lucide-react';

export const EnquiryModal: React.FC = () => {
  const { isEnquiryModalOpen, setIsEnquiryModalOpen, enquiryPreFillProduct, setEnquiryPreFillProduct, refreshData } = useSite();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: enquiryPreFillProduct || 'Sofa Set',
    message: enquiryPreFillProduct ? `I am interested in ${enquiryPreFillProduct}. Please share price and customization details.` : '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (enquiryPreFillProduct) {
      setFormData((prev) => ({
        ...prev,
        requirement: enquiryPreFillProduct,
        message: `I am interested in ${enquiryPreFillProduct}. Please share price and customization options.`,
      }));
    }
  }, [enquiryPreFillProduct]);

  if (!isEnquiryModalOpen) return null;

  const handleClose = () => {
    setIsEnquiryModalOpen(false);
    setEnquiryPreFillProduct(undefined);
    setSuccessMsg(null);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setErrorMsg('Please enter your name, phone, and message.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);
      await sendContactEnquiry(formData);
      setSuccessMsg('Enquiry submitted successfully! We will call/WhatsApp you shortly.');
      setFormData({ name: '', phone: '', email: '', requirement: 'Sofa Set', message: '' });
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit enquiry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white text-[#2C1B13] rounded-2xl max-w-lg w-full p-6 sm:p-8 border-2 border-[#C89B3C] shadow-2xl relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#2C1B13] text-[#D9B96A] hover:bg-[#4A2C1A]"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-heading text-2xl font-bold text-[#2C1B13] mb-1">
          Quick Furniture Enquiry
        </h3>
        <p className="text-xs text-[#2C1B13]/70 mb-6">
          Shri Khatu Shyam Furniture House • Shamsabad, Agra
        </p>

        {successMsg ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#2F7D5B] mx-auto" />
            <p className="text-base font-bold text-[#2C1B13]">{successMsg}</p>
            <button
              onClick={handleClose}
              className="px-6 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Message *</label>
              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-sm hover:bg-[#4A2C1A] flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-[#C89B3C]" />
              <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
