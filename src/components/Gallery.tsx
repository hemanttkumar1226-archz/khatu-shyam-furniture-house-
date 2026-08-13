import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { GalleryImage } from '../types';
import { Sparkles, Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

export const Gallery: React.FC = () => {
  const { siteData } = useSite();
  const gallery = siteData?.gallery || [];
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office', 'Custom Furniture', 'Showroom'];

  const filteredGallery = gallery.filter((img) => {
    if (activeCategory === 'All') return true;
    return img.category.toLowerCase() === activeCategory.toLowerCase();
  });

  return (
    <motion.section
      id="gallery"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#EFE6DA]/40 text-[#2C1B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Showroom & Client Installation Gallery</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
            Our Craftsmanship Gallery
          </h2>
          <p className="mt-3 text-base text-[#2C1B13]/70 font-normal">
            Browse real photographs of our custom sofas, bed suites, dining arrangements, and showroom exhibits.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-[#2C1B13] text-[#D9B96A] border-2 border-[#C89B3C] shadow-md'
                  : 'bg-white text-[#2C1B13]/80 hover:bg-[#EFE6DA] border border-[#C89B3C]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#C89B3C]/40 p-8 max-w-sm mx-auto">
            <ImageIcon className="w-8 h-8 text-[#C89B3C] mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#2C1B13]">No gallery photos in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((img) => (
              <div
                key={img.id}
                onClick={() => setLightboxImage(img)}
                className="group relative cursor-pointer h-72 rounded-2xl overflow-hidden bg-[#2C1B13] border border-[#C89B3C]/30 shadow-md hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={img.imageUrl}
                  alt={img.title || 'Furniture Gallery Image'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Hover Action Button */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="p-2.5 rounded-full bg-black/60 text-white hover:bg-[#C89B3C] hover:text-[#2C1B13] transition-colors flex items-center justify-center shadow-lg backdrop-blur-sm">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full max-h-[90vh] bg-[#2C1B13] rounded-2xl border-2 border-[#C89B3C] overflow-hidden p-4 sm:p-6 text-white flex flex-col items-center">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 text-white hover:bg-[#C89B3C] hover:text-[#2C1B13] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full h-[75vh] flex items-center justify-center bg-black/40 rounded-xl overflow-hidden">
              <img
                src={lightboxImage.imageUrl}
                alt={lightboxImage.title || 'Furniture Image'}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
};
