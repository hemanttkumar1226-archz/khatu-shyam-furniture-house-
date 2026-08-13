import React, { useState, useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { Sparkles, MessageCircle, ArrowRight, MapPin, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INDIAN_FURNITURE_SLIDES = [
  {
    id: 'slide-1',
    title: 'Royal Teakwood Maharaja Sofa Set',
    subtitle: '100% Seasoned Teak Wood Frame • 40-Density Sleepwell Foam',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000',
    tag: 'Living Room Masterpiece'
  },
  {
    id: 'slide-2',
    title: 'Imperial Teak Storage Bed Suite',
    subtitle: 'Dual Gas-Lift Hydraulic Storage • Handcarved Velvet Headboard',
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000',
    tag: 'Bedroom Luxury'
  },
  {
    id: 'slide-3',
    title: 'Italian Composite Marble 6-Seater Dining',
    subtitle: 'Gold PVD Brass Stainless Frame • Plush Upholstered Chairs',
    imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000',
    tag: 'Dining Elegance'
  },
  {
    id: 'slide-4',
    title: 'Custom Modular Sliding Wardrobe',
    subtitle: 'Waterproof HDMR Board • Soft-Close Heavy Slider Tracks',
    imageUrl: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000',
    tag: 'Smart Storage Solutions'
  },
  {
    id: 'slide-5',
    title: 'Motorized Leatherette Recliner',
    subtitle: '360° Swivel Rocker • Built-in USB Charging & Dual Cup Holders',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000',
    tag: 'Ultimate Comfort'
  }
];

export const Hero: React.FC = () => {
  const { siteData } = useSite();
  const hp = siteData?.homepage;
  const business = siteData?.businessInfo;
  const settings = siteData?.settings;
  const logoUrl = settings?.logoUrl || '/uploads/img_1786253511225_225.png';

  const [currentSlide, setCurrentSlide] = useState(0);

  const whatsappUrl = `https://wa.me/${(business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '')}?text=Hello%20Shri%20Khatu%20Shyam%20Furniture%20House,%20I%20would%20like%20to%20explore%20your%20furniture.`;

  // Auto-slide effect every 3.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % INDIAN_FURNITURE_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % INDIAN_FURNITURE_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + INDIAN_FURNITURE_SLIDES.length) % INDIAN_FURNITURE_SLIDES.length);
  };

  const slide = INDIAN_FURNITURE_SLIDES[currentSlide];

  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#2C1B13]"
    >
      {/* Dark & Gold Ambient Background */}
      <div className="absolute inset-0 z-0 bg-[#2C1B13]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#4A2C1A] via-[#2C1B13] to-[#1A100B]" />
        <div className="absolute top-10 right-10 w-[500px] h-[500px] rounded-full bg-[#C89B3C]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] rounded-full bg-[#D9B96A]/5 blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Heading, Rating & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Badge Rating */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#D9B96A] text-xs font-semibold uppercase tracking-wider backdrop-blur-sm shadow-md"
            >
              <Star className="w-4 h-4 fill-[#C89B3C] text-[#C89B3C]" />
              <span>{business?.rating || 5.0} ★ Rated Store ({business?.reviewCount || 34} Google Reviews)</span>
              <span className="text-[#EFE6DA] border-l border-[#C89B3C]/40 pl-2 ml-1">Shamsabad, Agra</span>
            </motion.div>

            {/* Headline with Brand Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
            >
              <img
                src={logoUrl || '/uploads/shri_khatu_shyam_furniture_house.png'}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/uploads/shri_khatu_shyam_furniture_house.png';
                }}
                alt="Shri Khatu Shyam Furniture House Logo"
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-44 lg:h-44 object-contain rounded-3xl bg-white p-2.5 sm:p-3 border-2 sm:border-3 border-[#C89B3C] shadow-[0_15px_35px_rgba(200,155,60,0.45)] shrink-0"
                referrerPolicy="no-referrer"
              />
              <h1 className="font-heading text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-md">
                {hp?.heroHeading || 'Shri Khatu Shyam Furniture House'}
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-base sm:text-lg text-[#EFE6DA]/90 font-normal leading-relaxed drop-shadow"
            >
              {hp?.heroSubheading || 'Premium sofas, beds, dining furniture, wardrobes and custom furniture crafted for modern Indian homes.'}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-gradient-to-r from-[#C89B3C] to-[#D9B96A] text-[#2C1B13] hover:shadow-xl hover:shadow-[#C89B3C]/20 hover:scale-[1.02] transition-all duration-200"
              >
                <span>View Craftsmanship Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#4A2C1A]/80 text-white border border-[#C89B3C]/40 hover:bg-[#2C1B13] backdrop-blur-sm transition-all duration-200"
              >
                <MapPin className="w-4 h-4 text-[#C89B3C]" />
                <span>Visit Showroom</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-bold bg-[#2F7D5B] text-white hover:bg-[#256348] transition-all duration-200 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </motion.div>

            {/* Quick Location & Phone Specs Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#EFE6DA]/80">
              <div>
                <span className="block text-[#C89B3C] font-semibold uppercase tracking-wider text-[11px]">Location</span>
                <span className="font-medium text-white">Shamsabad, Agra, UP</span>
              </div>
              <div>
                <span className="block text-[#C89B3C] font-semibold uppercase tracking-wider text-[11px]">Timings</span>
                <span className="font-medium text-white">Open Till {business?.closingTime || '9:00 PM'}</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-[#C89B3C] font-semibold uppercase tracking-wider text-[11px]">Direct Call</span>
                <span className="font-bold text-[#D9B96A]">{business?.phone || '09012407322'}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Pure Floating Cloud Furniture Showcase (Admin Controlled) */}
          <div className="lg:col-span-6 relative h-[360px] xs:h-[420px] sm:h-[580px] lg:h-[620px] flex items-center justify-center">
            
            {/* Ambient Background Glowing Cloud Silhouettes */}
            <motion.div
              animate={{ x: [-30, 30, -30], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-2 left-6 w-72 sm:w-96 h-36 sm:h-48 bg-white/10 rounded-[100px] blur-3xl pointer-events-none"
            />
            <motion.div
              animate={{ x: [30, -30, 30], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-4 right-6 w-72 sm:w-96 h-40 sm:h-52 bg-[#C89B3C]/20 rounded-[120px] blur-3xl pointer-events-none"
            />

            {/* Cloud Image 1: Top Left */}
            <motion.div
              animate={{ 
                y: [0, -16, 0], 
                x: [0, 6, -6, 0],
                rotate: [0, 2, -2, 0] 
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.08, zIndex: 30 }}
              className="absolute top-0 left-0 sm:left-1 w-[180px] xs:w-[210px] sm:w-[320px] md:w-[350px] h-[120px] xs:h-[145px] sm:h-[220px] md:h-[240px] p-1.5 sm:p-2.5 rounded-[28px] sm:rounded-[44px] bg-white/20 backdrop-blur-2xl border-2 border-white/60 shadow-[0_15px_35px_rgba(0,0,0,0.4)] transition-all cursor-pointer group overflow-hidden"
            >
              <img
                src={hp?.heroCloudImage1 || INDIAN_FURNITURE_SLIDES[0].imageUrl}
                alt="Furniture cloud 1"
                className="w-full h-full object-cover rounded-[20px] sm:rounded-[34px] group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Cloud Image 2: Top Right */}
            <motion.div
              animate={{ 
                y: [0, -20, 0], 
                x: [0, -8, 8, 0],
                rotate: [0, -3, 3, 0] 
              }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              whileHover={{ scale: 1.08, zIndex: 30 }}
              className="absolute top-4 sm:top-10 right-0 sm:right-1 w-[175px] xs:w-[200px] sm:w-[310px] md:w-[340px] h-[115px] xs:h-[140px] sm:h-[210px] md:h-[230px] p-1.5 sm:p-2.5 rounded-[28px] sm:rounded-[44px] bg-white/20 backdrop-blur-2xl border-2 border-white/60 shadow-[0_15px_35px_rgba(0,0,0,0.5)] transition-all cursor-pointer group overflow-hidden"
            >
              <img
                src={hp?.heroCloudImage2 || INDIAN_FURNITURE_SLIDES[2].imageUrl}
                alt="Furniture cloud 2"
                className="w-full h-full object-cover rounded-[20px] sm:rounded-[34px] group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Cloud Image 3: Bottom Center */}
            <motion.div
              animate={{ 
                y: [0, -15, 0], 
                x: [0, 8, -8, 0],
                rotate: [0, 2, -2, 0] 
              }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              whileHover={{ scale: 1.08, zIndex: 30 }}
              className="absolute bottom-1 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-12 w-[210px] xs:w-[240px] sm:w-[350px] md:w-[380px] h-[135px] xs:h-[160px] sm:h-[235px] md:h-[255px] p-2 sm:p-3 rounded-[32px] sm:rounded-[48px] bg-white/20 backdrop-blur-2xl border-2 border-white/70 shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all cursor-pointer group overflow-hidden"
            >
              <img
                src={hp?.heroCloudImage3 || INDIAN_FURNITURE_SLIDES[1].imageUrl}
                alt="Furniture cloud 3"
                className="w-full h-full object-cover rounded-[24px] sm:rounded-[36px] group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

          </div>

        </div>
      </div>
    </motion.section>
  );
};
