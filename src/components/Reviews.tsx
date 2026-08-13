import React from 'react';
import { useSite } from '../context/SiteContext';
import { Star, Quote, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const Reviews: React.FC = () => {
  const { siteData, setIsEnquiryModalOpen } = useSite();
  const reviews = siteData?.reviews || [];
  const business = siteData?.businessInfo;

  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#EFE6DA]/30 text-[#2C1B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Verified Customer Feedback</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
            What Our Customers Say
          </h2>

          <div className="mt-4 inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white border border-[#C89B3C]/30 shadow-md">
            <div className="flex text-[#C89B3C]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C89B3C]" />
              ))}
            </div>
            <span className="text-base font-bold text-[#2C1B13]">
              {business?.rating || 5.0} / 5.0 Rating
            </span>
            <span className="text-xs text-[#2C1B13]/60 border-l border-[#C89B3C]/30 pl-3">
              ({business?.reviewCount || 34} Google Reviews)
            </span>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-7 rounded-2xl bg-white border border-[#C89B3C]/20 shadow-md flex flex-col justify-between hover:shadow-xl transition-shadow relative"
            >
              <Quote className="w-10 h-10 text-[#C89B3C]/20 absolute top-6 right-6" />

              <div>
                {/* Rating Stars */}
                <div className="flex text-[#C89B3C] mb-4">
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C89B3C]" />
                  ))}
                </div>

                <p className="text-sm text-[#2C1B13]/80 italic leading-relaxed">
                  "{rev.reviewText}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE6DA] flex items-center justify-between">
                <div>
                  <h4 className="font-heading text-base font-bold text-[#2C1B13]">
                    {rev.customerName}
                  </h4>
                  <p className="text-xs text-[#2C1B13]/60 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#C89B3C]" />
                    {rev.location || 'Agra'}
                  </p>
                </div>

                <span className="text-[11px] text-[#2C1B13]/50">
                  {rev.reviewDate}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setIsEnquiryModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors shadow-md"
          >
            Become Our Next Satisfied Customer — Get In Touch
          </button>
        </div>

      </div>
    </motion.section>
  );
};
