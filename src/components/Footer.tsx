import React from 'react';
import { useSite } from '../context/SiteContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { GlassSocialIcon } from './GlassSocialIcons';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  const { siteData } = useSite();
  const settings = siteData?.settings;
  const business = siteData?.businessInfo;
  const rawNavigation = siteData?.navigation || [];
  const social = siteData?.socialLinks;

  // Filter out Collections and Products pages completely from footer
  const navigation = rawNavigation.filter(item => {
    const label = item.label.toLowerCase();
    const url = item.url.toLowerCase();
    return !label.includes('collection') && !label.includes('product') && !url.includes('collections') && !url.includes('products');
  });

  return (
    <motion.footer
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-[#2C1B13] text-[#EFE6DA] border-t-2 border-[#C89B3C] pt-16 pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C89B3C]/20">
          
          {/* Brand Info */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={settings?.logoUrl || '/uploads/shri_khatu_shyam_furniture_house.png'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/uploads/shri_khatu_shyam_furniture_house.png';
                }}
                alt={business?.businessName || 'Shri Khatu Shyam Furniture House'}
                className="w-12 h-12 rounded-full object-contain bg-white border-2 border-[#C89B3C] p-0.5 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-tight">
                  SHRI KHATU SHYAM FURNITURE HOUSE
                </h3>
                <span className="text-xs text-[#C89B3C] tracking-widest uppercase font-semibold">
                  {business?.tagline || 'Comfort • Quality • Trust'}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#EFE6DA]/80 leading-relaxed max-w-lg">
              {business?.aboutDescription ||
                'Premier sofa and furniture showroom in Shamsabad, Agra. Crafted with solid teakwood, high-density foam, and luxury upholstery.'}
            </p>

            {/* Cute Glassy Animated Social Icons */}
            <div className="flex items-center flex-wrap gap-3 pt-3">
              <GlassSocialIcon platform="youtube" href={social?.youTube || 'https://youtube.com'} size="md" />
              <GlassSocialIcon platform="facebook" href={social?.facebook || 'https://facebook.com'} size="md" />
              <GlassSocialIcon platform="whatsapp" href={social?.whatsApp || 'https://wa.me/919012407322'} size="md" />
              <GlassSocialIcon platform="telegram" href="https://t.me" size="md" />
              <GlassSocialIcon platform="instagram" href={social?.instagram || 'https://instagram.com'} size="md" />
              <GlassSocialIcon platform="twitter" href={social?.twitter || 'https://twitter.com'} size="md" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D9B96A] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navigation.map((nav) => (
                <li key={nav.id}>
                  <a href={nav.url} className="hover:text-[#C89B3C] transition-colors">
                    {nav.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3 text-xs sm:text-sm">
            <h4 className="font-heading text-sm font-bold text-[#D9B96A] uppercase tracking-wider">
              Showroom Location
            </h4>
            <p className="flex items-start gap-2 text-[#EFE6DA]/90">
              <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
              <span>Maruti City Road, Road, near Petrol Pump, Shamsabad, Agra, Uttar Pradesh 282001</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C89B3C] shrink-0" />
              <a href={`tel:${business?.phone || '09012407322'}`} className="hover:text-[#C89B3C] font-semibold">
                {business?.phone || '09012407322'}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C89B3C] shrink-0" />
              <span>{business?.openingTime || '09:00 AM'} - {business?.closingTime || '09:00 PM'} (Daily)</span>
            </p>
          </div>

        </div>

        {/* Bottom Copyright (Admin Login Button Completely Removed from UI) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EFE6DA]/60 gap-4">
          <p>{settings?.copyrightText || '© 2026 Shri Khatu Shyam Furniture House. All Rights Reserved.'}</p>
          <div>
            <a href="#home" className="hover:text-[#C89B3C]">Back to Top &uarr;</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};
