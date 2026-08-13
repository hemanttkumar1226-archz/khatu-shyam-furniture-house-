import React, { useState, useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { Phone, MessageCircle, Menu, X, Send, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { siteData } = useSite();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const settings = siteData?.settings;
  const business = siteData?.businessInfo;
  const rawNavigation = siteData?.navigation || [];

  // Filter out Collections and Products pages completely from website navbar
  const navigation = rawNavigation.filter(item => {
    const label = item.label.toLowerCase();
    const url = item.url.toLowerCase();
    return !label.includes('collection') && !label.includes('product') && !url.includes('collections') && !url.includes('products');
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${(business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '')}?text=Hello%20Shri%20Khatu%20Shyam%20Furniture%20House,%20I%20have%20an%20enquiry.`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F5EF]/95 backdrop-blur-md shadow-lg text-[#2C1B13] border-b border-[#C89B3C]/30'
          : 'bg-gradient-to-b from-black/85 via-black/50 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Title */}
          <a href="#home" className="flex items-center gap-3 group">
            <img
              src={settings?.logoUrl || '/uploads/shri_khatu_shyam_furniture_house.png'}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/uploads/shri_khatu_shyam_furniture_house.png';
              }}
              alt="SHRI KHATU SHYAM FURNITURE HOUSE"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-contain bg-white border-2 border-[#C89B3C] p-0.5 shadow-md group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className={`block font-heading text-base sm:text-lg lg:text-xl font-extrabold tracking-tight leading-tight transition-colors ${
                isScrolled ? 'text-[#2C1B13]' : 'text-white'
              }`}>
                SHRI KHATU SHYAM FURNITURE HOUSE
              </span>
              <span className="block text-[10px] sm:text-xs text-[#C89B3C] tracking-widest uppercase font-semibold">
                {business?.tagline || 'Comfort • Quality • Trust'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target={item.openInNewTab ? '_blank' : '_self'}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                className={`transition-colors duration-200 hover:text-[#C89B3C] ${
                  isScrolled ? 'text-[#2C1B13]/90' : 'text-white/95'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons (Call & WhatsApp only - Enquire removed) */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${business?.phone || '09012407322'}`}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#4A2C1A] text-white hover:bg-[#2C1B13] border border-[#C89B3C]/40 transition-all shadow-md"
            >
              <Phone className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>Call</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#2F7D5B] text-white hover:bg-[#256348] transition-all shadow-md"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2.5 rounded-xl border transition-colors ${
                isScrolled ? 'text-[#2C1B13] bg-[#EFE6DA] border-[#C89B3C]/30' : 'text-white bg-black/50 border-white/20'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#2C1B13] text-white border-b-2 border-[#C89B3C] px-6 py-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-4">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-[#EFE6DA] hover:text-[#C89B3C] py-1 border-b border-white/10"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={`tel:${business?.phone || '09012407322'}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold bg-[#4A2C1A] text-white border border-[#C89B3C]"
              >
                <Phone className="w-4 h-4 text-[#C89B3C]" />
                <span>Call {business?.phone || '09012407322'}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold bg-[#2F7D5B] text-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
