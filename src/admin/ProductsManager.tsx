import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { addProduct, updateProduct, deleteProduct, uploadImage } from '../lib/api';
import { ProductItem } from '../types';
import { Package, Plus, Edit2, Trash2, Upload, CheckCircle2, AlertCircle, X, Star } from 'lucide-react';

export const ProductsManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const products = siteData?.products || [];
  const collections = siteData?.collections || [];

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingItem, setEditingItem] = useState<Partial<ProductItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  const handleOpenAdd = () => {
    setEditingItem({
      title: '',
      category: collections[0]?.name || 'Sofa Sets',
      description: '',
      priceText: 'Contact for Best Price',
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
      material: 'Solid Teak Wood & High Density Foam',
      dimensions: 'Customizable according to room size',
      isFeatured: true,
      badgeText: 'Showroom Best Seller',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: ProductItem) => {
    setEditingItem(product);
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
    if (!editingItem?.title || !editingItem?.category || !editingItem?.description) {
      setErrorMsg('Title, Category, and Description are required.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);

      if (editingItem.id) {
        await updateProduct(editingItem.id, editingItem);
        setSuccessMsg(`Product "${editingItem.title}" updated successfully!`);
      } else {
        await addProduct(editingItem as Omit<ProductItem, 'id'>);
        setSuccessMsg('New furniture product added to showroom catalog!');
      }

      setIsModalOpen(false);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save product');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete product "${title}"?`)) return;

    try {
      setErrorMsg(null);
      await deleteProduct(id);
      setSuccessMsg(`Product "${title}" deleted successfully.`);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete product');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Showroom Product Catalog</h2>
            <p className="text-xs text-[#2C1B13]/70">Add and manage sofas, beds, dining sets, wardrobes, recliners, and TV units.</p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C89B3C]" />
          <span>+ Add New Furniture Product</span>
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

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'All'
              ? 'bg-[#2C1B13] text-[#D9B96A]'
              : 'bg-white border border-[#C89B3C]/30 text-[#2C1B13] hover:bg-[#F8F5EF]'
          }`}
        >
          All Products ({products.length})
        </button>
        {collections.map((col) => (
          <button
            key={col.id}
            onClick={() => setSelectedCategory(col.name)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === col.name
                ? 'bg-[#2C1B13] text-[#D9B96A]'
                : 'bg-white border border-[#C89B3C]/30 text-[#2C1B13] hover:bg-[#F8F5EF]'
            }`}
          >
            {col.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-[#C89B3C]/30 overflow-hidden shadow-md flex flex-col justify-between">
            <div>
              <div className="h-48 bg-[#2C1B13] relative overflow-hidden">
                <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                {p.badgeText && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#C89B3C] text-[#2C1B13] font-bold text-[10px] uppercase">
                    {p.badgeText}
                  </span>
                )}
                {p.isFeatured && (
                  <span className="absolute top-3 right-3 p-1.5 rounded-full bg-[#2C1B13]/90 text-[#C89B3C]" title="Featured Home Item">
                    <Star className="w-3.5 h-3.5 fill-[#C89B3C]" />
                  </span>
                )}
              </div>

              <div className="p-5 space-y-2">
                <span className="text-[10px] font-bold text-[#C89B3C] uppercase tracking-wider block">
                  {p.category}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#2C1B13] leading-snug">{p.title}</h3>
                <p className="text-xs text-[#2C1B13]/70 line-clamp-2">{p.description}</p>
                <div className="pt-2 flex items-center justify-between text-xs border-t border-[#EFE6DA]">
                  <span className="font-bold text-[#4A2C1A]">{p.priceText}</span>
                  <span className="text-[11px] text-[#2C1B13]/60">{p.material}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F8F5EF] border-t border-[#EFE6DA] flex items-center justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(p)}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#C89B3C]/40 text-[#2C1B13] text-xs font-bold hover:bg-[#C89B3C] transition-colors flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              <button
                onClick={() => handleDelete(p.id, p.title)}
                className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-bold hover:bg-red-600 hover:text-white transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 border-2 border-[#C89B3C] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#2C1B13] text-[#D9B96A]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl font-bold text-[#2C1B13] mb-4">
              {editingItem?.id ? 'Edit Furniture Product' : 'Add Furniture Product'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={editingItem?.title || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Royal Maharaja L-Shape Sofa"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Category *</label>
                  <select
                    value={editingItem?.category || collections[0]?.name || 'Sofa Sets'}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  >
                    {collections.map((col) => (
                      <option key={col.id} value={col.name}>
                        {col.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={editingItem?.description || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. Crafted with seasoned Sheesham wood, 40-density Sleepwell cushioning, and imported velvet fabric."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Price / Quotation Text</label>
                  <input
                    type="text"
                    value={editingItem?.priceText || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, priceText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Starting from ₹38,500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={editingItem?.badgeText || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, badgeText: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Best Seller / New Model"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Material Specification</label>
                  <input
                    type="text"
                    value={editingItem?.material || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, material: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Teak Wood & Velvet Fabric"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Dimensions / Sizing</label>
                  <input
                    type="text"
                    value={editingItem?.dimensions || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, dimensions: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. 7ft x 9ft (Customizable)"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 py-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={editingItem?.isFeatured ?? true}
                  onChange={(e) => setEditingItem({ ...editingItem, isFeatured: e.target.checked })}
                  className="w-4 h-4 text-[#C89B3C] rounded border-gray-300 focus:ring-[#C89B3C]"
                />
                <label htmlFor="isFeatured" className="text-xs font-bold text-[#2C1B13]">
                  Highlight on Home Page Showcase
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Product Photo</label>
                <div className="flex items-center gap-4">
                  <img
                    src={editingItem?.imageUrl}
                    alt="Preview"
                    className="w-20 h-16 rounded-xl object-cover border border-[#C89B3C]"
                  />
                  <label className="px-4 py-2 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold cursor-pointer hover:bg-[#4A2C1A] flex items-center gap-2">
                    <Upload className="w-4 h-4 text-[#C89B3C]" />
                    <span>{isUploading ? 'Uploading...' : 'Upload Photo'}</span>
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
                  {isSaving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
