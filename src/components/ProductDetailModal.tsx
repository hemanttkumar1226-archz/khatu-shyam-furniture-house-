import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { X, MessageCircle, Send, Check, Shield } from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { selectedProductModal, setSelectedProductModal, setIsEnquiryModalOpen, setEnquiryPreFillProduct, siteData } = useSite();
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (!selectedProductModal) return null;

  const p = selectedProductModal;
  const business = siteData?.businessInfo;
  const currentImg = activeImage || p.mainImage;
  const allImages = [p.mainImage, ...(p.additionalImages || [])];

  const handleWhatsApp = () => {
    const phone = (business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '');
    const text = `Hello Shri Khatu Shyam Furniture House, I want to inquire about "${p.name}".`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleEnquireModal = () => {
    setEnquiryPreFillProduct(p.name);
    setSelectedProductModal(null);
    setIsEnquiryModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white text-[#2C1B13] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#C89B3C] shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProductModal(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#2C1B13] text-[#D9B96A] hover:bg-[#4A2C1A] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Left Column: Image Preview & Thumbnails */}
          <div className="space-y-4">
            <div className="h-72 sm:h-80 rounded-xl overflow-hidden bg-[#2C1B13] border border-[#C89B3C]/30 shadow-inner">
              <img
                src={currentImg}
                alt={p.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImg === img ? 'border-[#C89B3C] scale-105' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Specs & CTA */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider">
                {p.category}
              </span>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#2C1B13] mt-2 leading-tight">
                {p.name}
              </h2>

              <p className="mt-3 text-sm text-[#2C1B13]/80 leading-relaxed">
                {p.description}
              </p>

              {/* Price Display */}
              <div className="mt-4 pt-4 border-t border-[#EFE6DA]">
                {p.showPrice && p.price ? (
                  <div className="text-2xl font-bold text-[#2C1B13]">
                    ₹{p.price.toLocaleString('en-IN')}
                    <span className="text-xs text-[#2C1B13]/60 block font-normal">(Inclusive of all taxes)</span>
                  </div>
                ) : (
                  <div className="inline-block px-3 py-1.5 rounded-lg bg-[#2C1B13] text-[#C89B3C] text-xs font-bold uppercase tracking-wider">
                    Price Available on Enquiry
                  </div>
                )}
              </div>

              {/* Specifications List */}
              {p.specifications && Object.keys(p.specifications).length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider mb-2">Specifications</h4>
                  <div className="space-y-1.5 text-xs bg-[#F8F5EF] p-3.5 rounded-xl border border-[#C89B3C]/20">
                    {Object.entries(p.specifications).map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-[#EFE6DA] last:border-none pb-1.5 last:pb-0">
                        <span className="font-semibold text-[#2C1B13]">{k}</span>
                        <span className="text-[#2C1B13]/80 text-right">{v as string}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#EFE6DA]">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-[#2F7D5B] text-white hover:bg-[#256348] transition-colors shadow-md text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </button>

                <button
                  onClick={handleEnquireModal}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-[#C89B3C] text-[#2C1B13] hover:bg-[#D9B96A] transition-colors shadow-md text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#2C1B13]/70 pt-1">
                <Shield className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>100% Quality Assured • Direct Manufacturer Pricing</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
