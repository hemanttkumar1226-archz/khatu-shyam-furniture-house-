import React from 'react';
import { useSite } from '../context/SiteContext';
import { Award, ShieldCheck, Sparkles, Sliders, Tag, HeartHandshake, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const { siteData } = useSite();
  const whyUs = siteData?.whyChooseUs || [];

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'award': return <Award className="w-8 h-8 text-[#C89B3C]" />;
      case 'shieldcheck': return <ShieldCheck className="w-8 h-8 text-[#C89B3C]" />;
      case 'sparkles': return <Sparkles className="w-8 h-8 text-[#C89B3C]" />;
      case 'sliders': return <Sliders className="w-8 h-8 text-[#C89B3C]" />;
      case 'tag': return <Tag className="w-8 h-8 text-[#C89B3C]" />;
      case 'hearthandshake': return <HeartHandshake className="w-8 h-8 text-[#C89B3C]" />;
      default: return <CheckCircle className="w-8 h-8 text-[#C89B3C]" />;
    }
  };

  return (
    <motion.section
      id="why-us"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#2C1B13] text-white relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C89B3C]/20 border border-[#C89B3C]/40 text-[#D9B96A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Shri Khatu Shyam Guarantee</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Why Families Choose Us
          </h2>
          <p className="mt-3 text-base text-[#EFE6DA]/80 font-normal">
            For years, we have been Agra’s most trusted choice for durable, royal, and comfortable home furniture.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyUs.map((item) => (
            <div
              key={item.id}
              className="p-7 rounded-2xl bg-[#4A2C1A]/40 border border-[#C89B3C]/30 hover:border-[#C89B3C] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="p-3 rounded-xl bg-[#2C1B13] border border-[#C89B3C]/40 inline-block mb-5 group-hover:scale-110 transition-transform">
                {getIcon(item.iconName)}
              </div>

              <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#D9B96A] transition-colors">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-[#EFE6DA]/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};
