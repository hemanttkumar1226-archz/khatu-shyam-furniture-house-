import React from 'react';
import { useSite } from '../context/SiteContext';
import { ShieldCheck, Sparkles, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  const { siteData } = useSite();
  const hp = siteData?.homepage;
  const business = siteData?.businessInfo;

  const aboutImage = hp?.aboutImageUrl || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200';
  const highlights = hp?.aboutHighlights || [
    '100% Solid Seasoned Hardwood Construction',
    'Custom Upholstery & Cushioning Options',
    'Direct Manufacturer Pricing & Fair Value',
    '5.0 Rated Customer Satisfaction in Agra'
  ];

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#F8F5EF] text-[#2C1B13] border-b border-[#EFE6DA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Luxury Framing */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={aboutImage}
                alt={hp?.aboutHeading || 'Crafted for Comfort'}
                className="w-full h-[400px] sm:h-[500px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B13]/60 via-transparent to-transparent" />
            </div>

            {/* Experience / Rating Badge Floating Over Image */}
            <div className="absolute -bottom-6 -right-2 sm:bottom-6 sm:-right-6 bg-[#2C1B13] text-[#F8F5EF] p-5 rounded-2xl shadow-xl border-2 border-[#C89B3C] max-w-xs">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#C89B3C]/20 rounded-xl text-[#C89B3C]">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-2xl font-bold font-heading text-[#C89B3C]">5.0 ★ Rating</div>
                  <div className="text-xs text-[#EFE6DA]/80">34 Verified Customer Reviews</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Features */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>About Our Showroom</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13] leading-tight">
              {hp?.aboutHeading || 'Crafted for Comfort. Designed for Life.'}
            </h2>

            <p className="text-base sm:text-lg text-[#2C1B13]/80 leading-relaxed">
              {hp?.aboutDescription ||
                'At Shri Khatu Shyam Furniture House, we believe that your home deserves the finest furniture that combines royal craftsmanship with long-lasting durability. Every piece in our showroom is manufactured using seasoned hardwoods, high-density foam, and luxury upholstery fabrics.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#C89B3C]/20 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#2F7D5B] shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-[#2C1B13] leading-snug">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Business Location Callout */}
            <div className="pt-4 border-t border-[#EFE6DA] flex items-center justify-between flex-wrap gap-4">
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#C89B3C] font-semibold">Store Address</span>
                <span className="text-sm font-medium text-[#2C1B13]">Maruti City Road, Road, near Petrol Pump, Shamsabad, Agra, Uttar Pradesh 282001</span>
              </div>
              <a
                href={business?.googleMapsUrl || '#contact'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#4A2C1A] hover:text-[#C89B3C] underline uppercase tracking-wider"
              >
                View Map Directions &rarr;
              </a>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};
