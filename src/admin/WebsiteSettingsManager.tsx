import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { updateSettings, uploadImage } from '../lib/api';
import { Globe, Upload, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export const WebsiteSettingsManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const settings = siteData?.settings;

  const [form, setForm] = useState({
    websiteTitle: settings?.websiteTitle || '',
    websiteDescription: settings?.websiteDescription || '',
    logoUrl: settings?.logoUrl || '',
    faviconUrl: settings?.faviconUrl || '',
    seoTitle: settings?.seoTitle || '',
    seoDescription: settings?.seoDescription || '',
    ogImageUrl: settings?.ogImageUrl || '',
    copyrightText: settings?.copyrightText || '',
    isSiteActive: settings?.isSiteActive ?? true,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'ogImageUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image size must be less than 10MB.');
      return;
    }

    try {
      setIsUploadingLogo(true);
      setErrorMsg(null);
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result as string;
          const uploadedUrl = await uploadImage(base64, file.name);
          setForm((prev) => ({ ...prev, [field]: uploadedUrl }));
          setSuccessMsg('Image uploaded successfully! Click "Save Settings" to apply.');
        } catch (err: any) {
          setErrorMsg(err.message || 'Image upload failed');
        } finally {
          setIsUploadingLogo(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to read image');
      setIsUploadingLogo(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateSettings(form);
      setSuccessMsg('Website settings saved! Changes are now live on the public website.');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update website settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-4xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <Globe className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Website & SEO Settings</h2>
          <p className="text-xs text-[#2C1B13]/70">Configure website brand identity, logos, SEO meta tags, and footer copyright.</p>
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
        {/* Brand Logo Upload Section */}
        <div className="p-5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 space-y-4">
          <h3 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider">Business Brand Logo</h3>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full border-2 border-[#C89B3C] overflow-hidden bg-[#2C1B13] shrink-0 flex items-center justify-center">
              {form.logoUrl ? (
                <img src={form.logoUrl} alt="Logo Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-[#C89B3C] font-bold text-xl">KS</span>
              )}
            </div>

            <div className="space-y-2 text-center sm:text-left flex-1">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] transition-colors shadow">
                <Upload className="w-4 h-4 text-[#C89B3C]" />
                <span>{isUploadingLogo ? 'Uploading...' : 'Upload New Logo Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'logoUrl')}
                  className="hidden"
                  disabled={isUploadingLogo}
                />
              </label>
              <p className="text-[11px] text-[#2C1B13]/60">Supports PNG, JPG, WEBP. Transparent background recommended.</p>
            </div>
          </div>
        </div>

        {/* General Site Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Website Title</label>
            <input
              type="text"
              required
              value={form.websiteTitle}
              onChange={(e) => setForm({ ...form, websiteTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Copyright Footer Text</label>
            <input
              type="text"
              required
              value={form.copyrightText}
              onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Website Description</label>
          <textarea
            rows={2}
            value={form.websiteDescription}
            onChange={(e) => setForm({ ...form, websiteDescription: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        {/* SEO Meta Tags */}
        <div className="p-5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 space-y-4">
          <h3 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider">Search Engine Optimization (SEO)</h3>
          
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">SEO Title Tag</label>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">SEO Meta Description</label>
            <textarea
              rows={2}
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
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
          <span>{isSaving ? 'Saving Settings...' : 'Save Settings'}</span>
        </button>
      </form>
    </div>
  );
};
