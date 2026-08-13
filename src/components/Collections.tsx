import React from 'react';
import { useSite } from '../context/SiteContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Collections: React.FC = () => {
  const { siteData, setSelectedCategory } = useSite();
  const collections = siteData?.collections || [];

  const handleSelectCollection = (categoryName: string) => {
    setSelectedCategory(categoryName);
    const elem = document.getElementById('products');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="collections"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#EFE6DA]/50 text-[#2C1B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Curated Furniture Categories</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
            Explore Our Signature Collections
          </h2>
          <p className="mt-3 text-base text-[#2C1B13]/70 font-normal">
            Handcrafted luxury pieces designed to elevate every corner of your living room, bedroom, dining space, and office.
          </p>
        </div>

        {/* Collection Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {collections.map((col) => (
            <div
              key={col.id}
              onClick={() => handleSelectCollection(col.name)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[#C89B3C]/20 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
            >
              <div className="relative h-56 overflow-hidden bg-[#2C1B13]">
                <img
                  src={col.imageUrl}
                  alt={col.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#2C1B13] group-hover:text-[#4A2C1A] transition-colors">
                    {col.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#2C1B13]/70 line-clamp-2">
                    {col.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#EFE6DA] flex items-center justify-between text-xs font-semibold text-[#4A2C1A] group-hover:text-[#C89B3C]">
                  <span>Explore Items</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
