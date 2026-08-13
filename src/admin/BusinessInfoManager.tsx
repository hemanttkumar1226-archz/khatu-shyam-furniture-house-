import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { updateBusinessInfo } from '../lib/api';
import { Building2, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export const BusinessInfoManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const business = siteData?.businessInfo;

  const [form, setForm] = useState({
    businessName: business?.businessName || '',
    tagline: business?.tagline || '',
    phone: business?.phone || '',
    whatsAppNumber: business?.whatsAppNumber || '',
    email: business?.email || '',
    address: business?.address || '',
    googleMapsUrl: business?.googleMapsUrl || '',
    openingTime: business?.openingTime || '',
    closingTime: business?.closingTime || '',
    openingDays: business?.openingDays || '',
    aboutTitle: business?.aboutTitle || '',
    aboutDescription: business?.aboutDescription || '',
    rating: business?.rating || 5.0,
    reviewCount: business?.reviewCount || 34,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateBusinessInfo(form);
      setSuccessMsg('Showroom & Business information updated successfully!');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update business info');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-4xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Showroom & Contact Details</h2>
          <p className="text-xs text-[#2C1B13]/70">Manage phone numbers, WhatsApp, Agra showroom location, map link, and business hours.</p>
        </div>
      </div>

      {successMsg && (
        <div className="mb-6 p-4 rounded-xl bg-[#2F7D5B]/10 border border-[#2F7D5B]/30 text-[#2F7D5B] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Showroom Business Name</label>
            <input
              type="text"
              required
              value={form.businessName}
              onChange={(e) => setForm({ ...form, businessName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        {/* Contact Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Primary Phone Number</label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">WhatsApp Number</label>
            <input
              type="text"
              required
              value={form.whatsAppNumber}
              onChange={(e) => setForm({ ...form, whatsAppNumber: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        {/* Location & Timings */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Opening Days</label>
            <input
              type="text"
              value={form.openingDays}
              onChange={(e) => setForm({ ...form, openingDays: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Opening Time</label>
            <input
              type="text"
              value={form.openingTime}
              onChange={(e) => setForm({ ...form, openingTime: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Closing Time</label>
            <input
              type="text"
              value={form.closingTime}
              onChange={(e) => setForm({ ...form, closingTime: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Full Showroom Address</label>
          <textarea
            rows={2}
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Google Maps Directions URL</label>
          <input
            type="text"
            value={form.googleMapsUrl}
            onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        {/* About Section */}
        <div className="p-5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 space-y-4">
          <h3 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider">About Showroom Content</h3>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">About Section Title</label>
            <input
              type="text"
              value={form.aboutTitle}
              onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">About Section Description</label>
            <textarea
              rows={4}
              value={form.aboutDescription}
              onChange={(e) => setForm({ ...form, aboutDescription: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-3 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-lg"
        >
          <Save className="w-4 h-4 text-[#C89B3C]" />
          <span>{isSaving ? 'Saving...' : 'Save Showroom Info'}</span>
        </button>
      </form>
    </div>
  );
};
