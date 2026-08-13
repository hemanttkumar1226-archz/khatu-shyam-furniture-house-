import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { addGalleryImage, updateGalleryImage, deleteGalleryImage, uploadImage } from '../lib/api';
import { GalleryItem } from '../types';
import { Image as ImageIcon, Plus, Edit2, Trash2, Upload, CheckCircle2, AlertCircle, X } from 'lucide-react';

export const GalleryManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const gallery = siteData?.gallery || [];

  const [editingItem, setEditingItem] = useState<Partial<GalleryItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingItem({
      title: '',
      category: 'Showroom',
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
      caption: 'Real showroom display unit in Shamsabad, Agra.',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: GalleryItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setErrorMsg(null);
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64 = reader.result as string;
          const uploadedUrl = await uploadImage(base64, file.name);
          setEditingItem((prev) => ({ ...prev, imageUrl: uploadedUrl }));
        } catch (err: any) {
          setErrorMsg(err.message || 'Image upload failed');
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to read image');
      setIsUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title || !editingItem?.category) {
      setErrorMsg('Title and Category are required.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);

      if (editingItem.id) {
        await updateGalleryImage(editingItem.id, editingItem);
        setSuccessMsg('Gallery item updated successfully!');
      } else {
        await addGalleryImage(editingItem as Omit<GalleryItem, 'id'>);
        setSuccessMsg('New gallery photo published!');
      }

      setIsModalOpen(false);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save gallery item');
    } finally {
      setIsSaving(false);
    }
  };

  const [deletingItem, setDeletingItem] = useState<{ id: string; title: string } | null>(null);

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await deleteGalleryImage(deletingItem.id);
      setSuccessMsg(`Photo "${deletingItem.title}" deleted from gallery.`);
      setDeletingItem(null);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete photo');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Showroom & Delivery Gallery</h2>
            <p className="text-xs text-[#2C1B13]/70">Upload photos of real customer homes in Agra, showroom floor setups, and custom furniture crafting.</p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C89B3C]" />
          <span>+ Upload Gallery Photo</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-[#2F7D5B]/10 border border-[#2F7D5B]/30 text-[#2F7D5B] text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-[#C89B3C]/30 overflow-hidden shadow-md flex flex-col justify-between">
            <div>
              <div className="h-44 bg-[#2C1B13] relative overflow-hidden">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#2C1B13]/90 text-[#D9B96A] font-bold text-[10px] uppercase border border-[#C89B3C]/40">
                  {item.category}
                </span>
              </div>

              <div className="p-4 space-y-1">
                <h3 className="font-heading text-sm font-bold text-[#2C1B13]">{item.title}</h3>
                {item.caption && <p className="text-xs text-[#2C1B13]/70 line-clamp-2">{item.caption}</p>}
              </div>
            </div>

            <div className="p-3 bg-[#F8F5EF] border-t border-[#EFE6DA] flex items-center justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(item)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#C89B3C]/40 text-[#2C1B13] text-xs font-bold hover:bg-[#C89B3C] transition-colors flex items-center gap-1"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => setDeletingItem({ id: item.id, title: item.title })}
                className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-bold hover:bg-red-600 hover:text-white transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border-2 border-[#C89B3C] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#2C1B13] text-[#D9B96A]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl font-bold text-[#2C1B13] mb-4">
              {editingItem?.id ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Photo Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem?.title || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. Royal Sofa Installation in Dayalbagh, Agra"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Category *</label>
                <select
                  value={editingItem?.category || 'Showroom'}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                >
                  <option value="Showroom">Showroom Display</option>
                  <option value="Living Room">Living Room Sofas</option>
                  <option value="Bedroom">Bedroom Suites</option>
                  <option value="Dining">Dining Sets</option>
                  <option value="Custom Work">Custom Crafting</option>
                  <option value="Customer Homes">Agra Customer Homes</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Caption / Details</label>
                <textarea
                  rows={2}
                  value={editingItem?.caption || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. 7-seater velvet sofa set with gold trim accents."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Image File</label>
                <div className="flex items-center gap-4">
                  <img
                    src={editingItem?.imageUrl}
                    alt="Preview"
                    className="w-20 h-16 rounded-xl object-cover border border-[#C89B3C]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] flex items-center gap-2">
                    <Upload className="w-4 h-4 text-[#C89B3C]" />
                    <span>{isUploading ? 'Uploading...' : 'Choose Image'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={isUploading} />
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFE6DA] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#EFE6DA] text-[#2C1B13] font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs hover:bg-[#4A2C1A]"
                >
                  {isSaving ? 'Saving...' : 'Save Gallery Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border-2 border-red-500 shadow-2xl space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#2C1B13]">Confirm Photo Deletion</h3>
            <p className="text-xs text-[#2C1B13]/80">
              Are you sure you want to permanently delete photo <span className="font-bold text-[#2C1B13]">"{deletingItem.title}"</span>?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingItem(null)}
                className="px-4 py-2 rounded-xl bg-[#EFE6DA] text-[#2C1B13] font-bold text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700"
              >
                {isSaving ? 'Deleting...' : 'Yes, Delete Photo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
