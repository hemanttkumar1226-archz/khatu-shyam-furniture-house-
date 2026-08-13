import React from 'react';
import { useSite } from '../context/SiteContext';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const Process: React.FC = () => {
  const { siteData } = useSite();
  const processSteps = siteData?.processSteps || [];

  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#F8F5EF] text-[#2C1B13] border-b border-[#EFE6DA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Seamless Buying Experience</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
            Our Simple 6-Step Process
          </h2>
          <p className="mt-3 text-base text-[#2C1B13]/70">
            How we take your home furniture idea from consultation to flawless installation.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step) => (
            <div
              key={step.id}
              className="relative p-6 rounded-2xl bg-white border border-[#C89B3C]/20 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-heading font-black text-[#C89B3C] tracking-tight">
                  {step.stepNumber}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#EFE6DA] text-[#4A2C1A] font-bold text-xs flex items-center justify-center">
                  Step
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-[#2C1B13] mb-2">
                {step.title}
              </h3>

              <p className="text-sm text-[#2C1B13]/70 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};
