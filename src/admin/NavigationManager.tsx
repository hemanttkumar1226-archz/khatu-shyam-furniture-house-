import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { updateNavigation } from '../lib/api';
import { NavigationItem } from '../types';
import { Menu, Save, CheckCircle2, AlertCircle, Plus, Trash2 } from 'lucide-react';

export const NavigationManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const [navItems, setNavItems] = useState<NavigationItem[]>(siteData?.navigation || []);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAdd = () => {
    setNavItems([
      ...navItems,
      { id: Date.now().toString(), label: 'New Link', url: '#section', order: navItems.length + 1 },
    ]);
  };

  const handleItemChange = (index: number, field: keyof NavigationItem, val: any) => {
    const updated = [...navItems];
    updated[index] = { ...updated[index], [field]: val };
    setNavItems(updated);
  };

  const handleDelete = (index: number) => {
    setNavItems(navItems.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateNavigation(navItems);
      setSuccessMsg('Website header menu navigation updated successfully!');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update navigation menu');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-3xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <Menu className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Header Navigation Links</h2>
          <p className="text-xs text-[#2C1B13]/70">Customize top header navigation menu items and scroll targets.</p>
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
        {navItems.map((item, idx) => (
          <div key={item.id || idx} className="p-4 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 flex items-center gap-3">
            <span className="font-bold text-xs text-[#2C1B13]/60 w-6">#{idx + 1}</span>

            <input
              type="text"
              required
              value={item.label}
              onChange={(e) => handleItemChange(idx, 'label', e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#C89B3C]/30 text-xs text-[#2C1B13] focus:outline-none"
              placeholder="Menu Label"
            />

            <input
              type="text"
              required
              value={item.url}
              onChange={(e) => handleItemChange(idx, 'url', e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#C89B3C]/30 text-xs text-[#2C1B13] focus:outline-none"
              placeholder="#section or /url"
            />

            <button
              type="button"
              onClick={() => handleDelete(idx)}
              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}

        <div className="pt-4 flex items-center justify-between border-t border-[#EFE6DA]">
          <button
            type="button"
            onClick={handleAdd}
            className="px-4 py-2 rounded-xl bg-[#EFE6DA] text-[#2C1B13] font-bold text-xs hover:bg-[#C89B3C] transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Menu Item</span>
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4 text-[#C89B3C]" />
            <span>{isSaving ? 'Saving...' : 'Save Navigation'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
