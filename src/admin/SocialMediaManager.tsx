import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { updateSocialLinks } from '../lib/api';
import { Share2, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export const SocialMediaManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const social = siteData?.socialLinks;

  const [form, setForm] = useState({
    instagram: social?.instagram || '',
    facebook: social?.facebook || '',
    youTube: social?.youTube || '',
    whatsApp: social?.whatsApp || '',
    twitter: social?.twitter || '',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateSocialLinks(form);
      setSuccessMsg('Social media links updated successfully!');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update social links');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-3xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <Share2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Social Media Profiles</h2>
          <p className="text-xs text-[#2C1B13]/70">Add links to Instagram, Facebook, YouTube, and WhatsApp for header and footer icons.</p>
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

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Instagram Profile URL</label>
          <input
            type="url"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="https://instagram.com/shri_khatu_shyam_furniture"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Facebook Page URL</label>
          <input
            type="url"
            value={form.facebook}
            onChange={(e) => setForm({ ...form, facebook: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="https://facebook.com/shrikhatushyamfurniture"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">YouTube Channel URL</label>
          <input
            type="url"
            value={form.youTube}
            onChange={(e) => setForm({ ...form, youTube: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="https://youtube.com/@shrikhatushyamfurniture"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">WhatsApp Direct Chat Link</label>
          <input
            type="url"
            value={form.whatsApp}
            onChange={(e) => setForm({ ...form, whatsApp: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="https://wa.me/919012407322"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Twitter / X Profile URL</label>
          <input
            type="url"
            value={form.twitter}
            onChange={(e) => setForm({ ...form, twitter: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="https://x.com/khatushyam_agra"
          />
        </div>

        <div className="pt-4 border-t border-[#EFE6DA]">
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4 text-[#C89B3C]" />
            <span>{isSaving ? 'Saving...' : 'Save Social Links'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
