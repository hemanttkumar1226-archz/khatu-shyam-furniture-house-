import React from 'react';
import { useSite } from '../context/SiteContext';
import { Phone, MessageCircle, Navigation, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassSocialIcon } from './GlassSocialIcons';

export const FloatingActions: React.FC = () => {
  const { siteData } = useSite();
  const business = siteData?.businessInfo;

  const phoneNum = business?.phone || '09012407322';
  const whatsappNum = (business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNum}?text=Hello%20Shri%20Khatu%20Shyam%20Furniture%20House,%20I%20have%20an%20enquiry.`;
  const mapsUrl = business?.googleMapsUrl || 'https://maps.google.com/?q=Maruti+City+Road+near+Petrol+Pump+Shamsabad+Agra+Uttar+Pradesh+282001';

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Floating Action Buttons (Cute Glassmorphism Floating Cards) */}
      <div className="hidden sm:flex flex-col gap-3 fixed bottom-6 right-6 z-40">
        <GlassSocialIcon
          platform="whatsapp"
          href={whatsappUrl}
          size="lg"
          label="WhatsApp"
        />
        <GlassSocialIcon
          platform="phone"
          href={`tel:${phoneNum}`}
          size="lg"
          label="Call Us"
        />
        <GlassSocialIcon
          platform="scrollTop"
          onClick={handleScrollToTop}
          size="lg"
          label="Scroll To Top"
        />
      </div>

      {/* Mobile Sticky Bottom Glass Bar */}
      <div className="sm:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/90 backdrop-blur-2xl border-2 border-white shadow-[0_15px_35px_rgba(44,27,19,0.25)] rounded-3xl p-2.5 flex items-center justify-around gap-2">
        <GlassSocialIcon platform="phone" href={`tel:${phoneNum}`} size="sm" />
        <GlassSocialIcon platform="whatsapp" href={whatsappUrl} size="sm" />
        <GlassSocialIcon platform="directions" href={mapsUrl} size="sm" />
        <GlassSocialIcon platform="scrollTop" onClick={handleScrollToTop} size="sm" />
      </div>
    </>
  );
};
