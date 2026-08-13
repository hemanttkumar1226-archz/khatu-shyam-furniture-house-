import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { Product } from '../types';
import { Search, Sparkles, MessageCircle, Eye, Star, Filter } from 'lucide-react';
import { motion } from 'motion/react';

export const Products: React.FC = () => {
  const { siteData, selectedCategory, setSelectedCategory, setSelectedProductModal, setIsEnquiryModalOpen, setEnquiryPreFillProduct } = useSite();
  const [searchTerm, setSearchTerm] = useState('');

  const products = siteData?.products || [];
  const business = siteData?.businessInfo;

  // Extract categories list
  const categoryList = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsAppProduct = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const phone = (business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '');
    const text = `Hello Shri Khatu Shyam Furniture House, I am interested in: "${p.name}". Please share details and pricing.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleEnquireModal = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setEnquiryPreFillProduct(p.name);
    setIsEnquiryModalOpen(true);
  };

  return (
    <motion.section
      id="products"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#F8F5EF] text-[#2C1B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>Showroom Furniture Catalog</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
              Featured Furniture & Products
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search sofa, bed, dining..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#C89B3C]/30 text-sm text-[#2C1B13] placeholder-[#2C1B13]/40 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
            <Search className="w-4 h-4 text-[#C89B3C] absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <div className="flex items-center text-xs font-bold text-[#4A2C1A] uppercase tracking-wider pr-2">
            <Filter className="w-3.5 h-3.5 mr-1 text-[#C89B3C]" />
            Filter:
          </div>
          {categoryList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                String(selectedCategory).toLowerCase() === String(cat).toLowerCase()
                  ? 'bg-[#2C1B13] text-[#D9B96A] border-2 border-[#C89B3C] shadow-md'
                  : 'bg-white text-[#2C1B13]/80 hover:bg-[#EFE6DA] border border-[#C89B3C]/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-[#C89B3C]/40 p-8 max-w-md mx-auto">
            <p className="text-base font-semibold text-[#2C1B13]">No products match your filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchTerm('');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#C89B3C] text-[#2C1B13] text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProductModal(p)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[#C89B3C]/20 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image & Badges */}
                <div className="relative h-64 overflow-hidden bg-[#2C1B13]">
                  <img
                    src={p.mainImage}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-xl bg-[#2C1B13]/90 text-white text-xs font-bold flex items-center gap-2 border border-[#C89B3C]">
                      <Eye className="w-4 h-4 text-[#C89B3C]" />
                      Quick View Details
                    </span>
                  </div>

                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#4A2C1A]/90 text-white text-[11px] font-semibold border border-[#C89B3C]/30 shadow-sm">
                    {p.category}
                  </span>

                  {p.isFeatured && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C89B3C] text-[#2C1B13] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow">
                      <Star className="w-3 h-3 fill-[#2C1B13]" /> Featured
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#2C1B13] group-hover:text-[#4A2C1A] transition-colors line-clamp-1">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#2C1B13]/70 line-clamp-2">
                      {p.description}
                    </p>

                    {/* Quick Specs Snippet */}
                    {p.specifications && Object.keys(p.specifications).length > 0 && (
                      <div className="mt-3 text-[11px] text-[#4A2C1A] bg-[#F8F5EF] p-2.5 rounded-lg border border-[#C89B3C]/20">
                        {Object.entries(p.specifications).slice(0, 2).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span className="font-semibold">{k}:</span>
                            <span className="text-[#2C1B13]/80">{v}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-[#EFE6DA] flex items-center justify-between gap-2">
                    <div>
                      {p.showPrice && p.price ? (
                        <span className="text-base font-bold text-[#2C1B13]">₹{p.price.toLocaleString('en-IN')}</span>
                      ) : (
                        <span className="text-xs font-bold text-[#C89B3C] bg-[#2C1B13] px-2.5 py-1 rounded-md">
                          Price on Enquiry
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleEnquireModal(p, e)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#EFE6DA] text-[#2C1B13] hover:bg-[#C89B3C] transition-colors"
                      >
                        Enquire
                      </button>

                      <button
                        onClick={(e) => handleWhatsAppProduct(p, e)}
                        className="p-2 rounded-lg bg-[#2F7D5B] text-white hover:bg-[#256348] transition-colors"
                        title="Inquire on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
};
