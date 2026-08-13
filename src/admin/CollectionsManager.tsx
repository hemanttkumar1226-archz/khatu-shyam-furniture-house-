import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { addCollection, updateCollection, deleteCollection, uploadImage } from '../lib/api';
import { CollectionItem } from '../types';
import { Layers, Plus, Edit2, Trash2, Upload, CheckCircle2, AlertCircle, X } from 'lucide-react';

export const CollectionsManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const collections = siteData?.collections || [];

  const [editingItem, setEditingItem] = useState<Partial<CollectionItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingItem({
      name: '',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
      itemCount: '15+ Models Available',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (col: CollectionItem) => {
    setEditingItem(col);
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
    if (!editingItem?.name || !editingItem?.description) {
      setErrorMsg('Collection Name and Description are required.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);

      if (editingItem.id) {
        await updateCollection(editingItem.id, editingItem);
        setSuccessMsg('Collection updated successfully!');
      } else {
        await addCollection(editingItem as Omit<CollectionItem, 'id'>);
        setSuccessMsg('New collection added successfully!');
      }

      setIsModalOpen(false);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save collection');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete collection "${name}"?`)) return;

    try {
      setErrorMsg(null);
      await deleteCollection(id);
      setSuccessMsg(`Collection "${name}" deleted successfully.`);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete collection');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Furniture Collections Management</h2>
            <p className="text-xs text-[#2C1B13]/70">Organize your furniture into categories like Sofas, Beds, Dining, and Wardrobes.</p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C89B3C]" />
          <span>Add New Collection</span>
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

      {/* Collections Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((col) => (
          <div key={col.id} className="bg-white rounded-2xl border border-[#C89B3C]/30 overflow-hidden shadow-md flex flex-col justify-between">
            <div>
              <div className="h-44 bg-[#2C1B13] overflow-hidden relative">
                <img src={col.imageUrl} alt={col.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#2C1B13]/90 text-[#D9B96A] font-bold text-[10px] uppercase border border-[#C89B3C]/40">
                  {col.itemCount || 'Available'}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-[#2C1B13]">{col.name}</h3>
                <p className="text-xs text-[#2C1B13]/70 mt-1 line-clamp-2">{col.description}</p>
              </div>
            </div>

            <div className="p-4 bg-[#F8F5EF] border-t border-[#EFE6DA] flex items-center justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(col)}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#C89B3C]/40 text-[#2C1B13] text-xs font-bold hover:bg-[#C89B3C] transition-colors flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => handleDelete(col.id, col.name)}
                className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-bold hover:bg-red-600 hover:text-white transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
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
              {editingItem?.id ? 'Edit Furniture Collection' : 'Create New Collection'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Collection Name *</label>
                <input
                  type="text"
                  required
                  value={editingItem?.name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. Royal Wooden Beds"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={editingItem?.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. Solid teakwood beds crafted with plush headboards and hidden hydraulic storage."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Item Count Badge</label>
                <input
                  type="text"
                  value={editingItem?.itemCount || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, itemCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. 20+ Designs Available"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Collection Cover Image</label>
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
                  {isSaving ? 'Saving...' : 'Save Collection'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
