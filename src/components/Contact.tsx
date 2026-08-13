import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { sendContactEnquiry } from '../lib/api';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const business = siteData?.businessInfo;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirement: 'Sofa Set',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      setErrorMsg('Please fill in your name, phone number, and message.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg(null);
      await sendContactEnquiry(formData);
      setSuccessMsg('Thank you! Your enquiry has been sent. Our team will contact you shortly.');
      setFormData({ name: '', phone: '', email: '', requirement: 'Sofa Set', message: '' });
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${(business?.whatsAppNumber || '919012407322').replace(/[^0-9]/g, '')}?text=Hello%20Shri%20Khatu%20Shyam%20Furniture%20House,%20I%20have%20a%20requirement.`;

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="py-20 bg-[#F8F5EF] text-[#2C1B13]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE6DA] text-[#4A2C1A] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span>Visit Showroom or Connect With Us</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1B13]">
            Get In Touch
          </h2>
          <p className="mt-3 text-base text-[#2C1B13]/70 font-normal">
            Have questions about custom sizes, fabric choices, or delivery in Agra? Send an enquiry or visit our showroom.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Business Info & Google Maps Embed (Light Theme) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-white text-[#2C1B13] border-2 border-[#C89B3C]/40 shadow-xl space-y-6">
              <h3 className="font-heading text-2xl font-bold text-[#2C1B13]">
                Showroom Information
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C89B3C] shrink-0 mt-1" />
                  <div>
                    <span className="block font-bold text-[#2C1B13]">Address:</span>
                    <span className="text-[#2C1B13]/85 font-medium leading-snug">
                      Maruti City Road, Road, near Petrol Pump, Shamsabad, Agra, Uttar Pradesh 282001
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C89B3C] shrink-0 mt-1" />
                  <div>
                    <span className="block font-bold text-[#2C1B13]">Phone / Call:</span>
                    <a href={`tel:${business?.phone || '09012407322'}`} className="text-[#4A2C1A] hover:text-[#C89B3C] font-extrabold text-base">
                      {business?.phone || '09012407322'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#2F7D5B] shrink-0 mt-1" />
                  <div>
                    <span className="block font-bold text-[#2C1B13]">WhatsApp:</span>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[#2F7D5B] hover:underline font-bold">
                      {business?.whatsAppNumber || '+91 90124 07322'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C89B3C] shrink-0 mt-1" />
                  <div>
                    <span className="block font-bold text-[#2C1B13]">Timings:</span>
                    <span className="text-[#2C1B13]/85 font-medium">{business?.openingDays || 'Monday - Sunday'}: {business?.openingTime || '09:00 AM'} - {business?.closingTime || '09:00 PM'}</span>
                  </div>
                </div>

                {business?.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C89B3C] shrink-0 mt-1" />
                    <div>
                      <span className="block font-bold text-[#2C1B13]">Email:</span>
                      <span className="text-[#2C1B13]/85">{business.email}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#C89B3C]/20 flex items-center justify-between">
                <a
                  href={`tel:${business?.phone || '09012407322'}`}
                  className="px-4 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold hover:bg-[#4A2C1A] transition-colors shadow-md"
                >
                  Call Showroom
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#2F7D5B] text-white text-xs font-bold hover:bg-[#256348] transition-colors shadow-md"
                >
                  WhatsApp Now
                </a>
              </div>
            </div>

            {/* Google Maps Embed Box */}
            <div className="rounded-2xl overflow-hidden border-2 border-[#C89B3C]/30 shadow-md h-64 bg-[#EFE6DA]">
              <iframe
                title="Shri Khatu Shyam Furniture House Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.8!2d78.1167!3d27.1167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397477611a51a9bf%3A0xb3e1642d99d3e387!2sMaruti%20City%20Rd%2C%20Shamsabad%2C%20Agra%2C%20Uttar%20Pradesh%20282001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-2xl border border-[#C89B3C]/20 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl font-bold text-[#2C1B13] mb-2">
                Send Furniture Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#2C1B13]/70 mb-6">
                Fill out the form below and our team will get back to you with catalogs and pricing within a few hours.
              </p>

              {successMsg && (
                <div className="mb-6 p-4 rounded-xl bg-[#2F7D5B]/10 border border-[#2F7D5B]/30 text-[#2F7D5B] text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">
                      Furniture Requirement
                    </label>
                    <select
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    >
                      <option value="Sofa Set">Sofa Set / Sectional</option>
                      <option value="Bed Suite">King / Queen Bed Suite</option>
                      <option value="Dining Table">Dining Table Set</option>
                      <option value="Wardrobe">Modular Wardrobe</option>
                      <option value="TV Unit">TV / Media Unit</option>
                      <option value="Office Furniture">Office / Study Furniture</option>
                      <option value="Recliner">Recliner Chair</option>
                      <option value="Custom Furniture">Custom Design Requirement</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">
                    Your Message / Custom Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-bold bg-[#2C1B13] text-[#D9B96A] hover:bg-[#4A2C1A] transition-all shadow-lg flex items-center justify-center gap-2 text-base"
                >
                  <Send className="w-5 h-5 text-[#C89B3C]" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};
