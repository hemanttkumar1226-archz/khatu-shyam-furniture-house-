import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { updateHeroSection, uploadImage } from '../lib/api';
import { Layout, Save, Upload, CheckCircle2, AlertCircle } from 'lucide-react';

export const HomepageManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const hp = siteData?.homepage;
  const hero = siteData?.heroSection || hp;

  const [form, setForm] = useState({
    title: hero?.title || hp?.heroHeading || '',
    subtitle: hero?.subtitle || hp?.heroSubheading || '',
    ctaText: hero?.ctaText || hp?.heroPrimaryBtnText || '',
    ctaLink: hero?.ctaLink || hp?.heroPrimaryBtnUrl || '',
    heroImageUrl: hero?.heroImageUrl || hp?.heroImageUrl || '',
    badgeText: hero?.badgeText || '',
    heroCloudImage1: hp?.heroCloudImage1 || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000',
    heroCloudImage2: hp?.heroCloudImage2 || 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000',
    heroCloudImage3: hp?.heroCloudImage3 || 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState<string | false>(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCloudImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldKey: 'heroImageUrl' | 'heroCloudImage1' | 'heroCloudImage2' | 'heroCloudImage3') => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(fieldKey);
      setErrorMsg(null);
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result as string;
          const uploadedUrl = await uploadImage(base64, file.name);
          setForm((prev) => ({ ...prev, [fieldKey]: uploadedUrl }));
          setSuccessMsg('Image uploaded successfully! Click "Save Hero Banner" to publish.');
        } catch (err: any) {
          setErrorMsg(err.message || 'Image upload failed');
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to read image file');
      setIsUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateHeroSection({
        heroHeading: form.title,
        heroSubheading: form.subtitle,
        heroPrimaryBtnText: form.ctaText,
        heroPrimaryBtnUrl: form.ctaLink,
        heroImageUrl: form.heroImageUrl,
        heroCloudImage1: form.heroCloudImage1,
        heroCloudImage2: form.heroCloudImage2,
        heroCloudImage3: form.heroCloudImage3,
      });
      setSuccessMsg('Hero banner and floating cloud images updated successfully! Check the home page preview.');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update hero section');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-4xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <Layout className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Hero Banner Management</h2>
          <p className="text-xs text-[#2C1B13]/70">Edit top website headline, luxury tagline, hero background photo, and CTA buttons.</p>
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
        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Hero Top Badge Text</label>
          <input
            type="text"
            value={form.badgeText}
            onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="e.g. Agra’s Most Trusted Furniture Showroom"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Main Headline</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Subtitle / Paragraph Description</label>
          <textarea
            rows={3}
            required
            value={form.subtitle}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Call-To-Action Button Text</label>
            <input
              type="text"
              value={form.ctaText}
              onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Button Scroll Link Target</label>
            <input
              type="text"
              value={form.ctaLink}
              onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            />
          </div>
        </div>

        {/* Hero Background Image Upload */}
        <div className="p-5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 space-y-4">
          <h3 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider">Hero Background Showcase Photo</h3>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-28 rounded-xl border-2 border-[#C89B3C] overflow-hidden bg-[#2C1B13] shrink-0">
              {form.heroImageUrl ? (
                <img src={form.heroImageUrl} alt="Hero Banner Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#EFE6DA]/60">No Image</div>
              )}
            </div>

            <div className="space-y-2 text-center sm:text-left flex-1">
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] transition-colors shadow">
                <Upload className="w-4 h-4 text-[#C89B3C]" />
                <span>{isUploading === 'heroImageUrl' ? 'Uploading Image...' : 'Upload Background Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleCloudImageUpload(e, 'heroImageUrl')}
                  className="hidden"
                  disabled={Boolean(isUploading)}
                />
              </label>
              <input
                type="text"
                value={form.heroImageUrl}
                onChange={(e) => setForm({ ...form, heroImageUrl: e.target.value })}
                placeholder="Or paste image URL here..."
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#C89B3C]/30 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Hero Floating Cloud Showcase Images */}
        <div className="p-5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 space-y-5">
          <div>
            <h3 className="text-xs font-bold text-[#4A2C1A] uppercase tracking-wider">Floating Cloud Showcase Images (Hero Right Side)</h3>
            <p className="text-[11px] text-[#2C1B13]/70 mt-0.5">Manage the 3 floating luxury furniture cloud photos that dynamically float in the hero showcase section.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cloud Image 1 */}
            <div className="p-4 bg-white rounded-xl border border-[#C89B3C]/30 space-y-3">
              <span className="block text-xs font-bold text-[#2C1B13]">Cloud 1 (Top Left)</span>
              <div className="w-full h-32 rounded-xl border border-[#C89B3C]/40 overflow-hidden bg-[#2C1B13]">
                {form.heroCloudImage1 ? (
                  <img src={form.heroCloudImage1} alt="Cloud 1" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#EFE6DA]/60">No Image</div>
                )}
              </div>
              <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] transition-colors shadow">
                <Upload className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{isUploading === 'heroCloudImage1' ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleCloudImageUpload(e, 'heroCloudImage1')}
                  className="hidden"
                  disabled={Boolean(isUploading)}
                />
              </label>
              <input
                type="text"
                value={form.heroCloudImage1}
                onChange={(e) => setForm({ ...form, heroCloudImage1: e.target.value })}
                placeholder="Paste Image URL..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#F8F5EF] border border-[#C89B3C]/30 text-xs focus:outline-none"
              />
            </div>

            {/* Cloud Image 2 */}
            <div className="p-4 bg-white rounded-xl border border-[#C89B3C]/30 space-y-3">
              <span className="block text-xs font-bold text-[#2C1B13]">Cloud 2 (Top Right)</span>
              <div className="w-full h-32 rounded-xl border border-[#C89B3C]/40 overflow-hidden bg-[#2C1B13]">
                {form.heroCloudImage2 ? (
                  <img src={form.heroCloudImage2} alt="Cloud 2" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#EFE6DA]/60">No Image</div>
                )}
              </div>
              <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] transition-colors shadow">
                <Upload className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{isUploading === 'heroCloudImage2' ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleCloudImageUpload(e, 'heroCloudImage2')}
                  className="hidden"
                  disabled={Boolean(isUploading)}
                />
              </label>
              <input
                type="text"
                value={form.heroCloudImage2}
                onChange={(e) => setForm({ ...form, heroCloudImage2: e.target.value })}
                placeholder="Paste Image URL..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#F8F5EF] border border-[#C89B3C]/30 text-xs focus:outline-none"
              />
            </div>

            {/* Cloud Image 3 */}
            <div className="p-4 bg-white rounded-xl border border-[#C89B3C]/30 space-y-3">
              <span className="block text-xs font-bold text-[#2C1B13]">Cloud 3 (Bottom Center)</span>
              <div className="w-full h-32 rounded-xl border border-[#C89B3C]/40 overflow-hidden bg-[#2C1B13]">
                {form.heroCloudImage3 ? (
                  <img src={form.heroCloudImage3} alt="Cloud 3" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#EFE6DA]/60">No Image</div>
                )}
              </div>
              <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] transition-colors shadow">
                <Upload className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{isUploading === 'heroCloudImage3' ? 'Uploading...' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleCloudImageUpload(e, 'heroCloudImage3')}
                  className="hidden"
                  disabled={Boolean(isUploading)}
                />
              </label>
              <input
                type="text"
                value={form.heroCloudImage3}
                onChange={(e) => setForm({ ...form, heroCloudImage3: e.target.value })}
                placeholder="Paste Image URL..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#F8F5EF] border border-[#C89B3C]/30 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-3 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-lg"
        >
          <Save className="w-4 h-4 text-[#C89B3C]" />
          <span>{isSaving ? 'Saving...' : 'Save Hero Banner'}</span>
        </button>
      </form>
    </div>
  );
};
