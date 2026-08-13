import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { addReview, updateReview, deleteReview } from '../lib/api';
import { ReviewItem } from '../types';
import { Star, Plus, Edit2, Trash2, CheckCircle2, AlertCircle, X } from 'lucide-react';

export const ReviewsManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const reviews = siteData?.reviews || [];

  const [editingItem, setEditingItem] = useState<Partial<ReviewItem> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleOpenAdd = () => {
    setEditingItem({
      customerName: '',
      location: 'Kamla Nagar, Agra',
      reviewText: '',
      rating: 5,
      reviewDate: 'Recent Purchase',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (rev: ReviewItem) => {
    setEditingItem(rev);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.customerName || !editingItem?.reviewText) {
      setErrorMsg('Customer Name and Review Text are required.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);

      if (editingItem.id) {
        await updateReview(editingItem.id, editingItem);
        setSuccessMsg('Review updated successfully!');
      } else {
        await addReview(editingItem as Omit<ReviewItem, 'id'>);
        setSuccessMsg('New customer review added!');
      }

      setIsModalOpen(false);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save review');
    } finally {
      setIsSaving(false);
    }
  };

  const [deletingItem, setDeletingItem] = useState<{ id: string; name: string } | null>(null);

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      setIsSaving(true);
      setErrorMsg(null);
      await deleteReview(deletingItem.id);
      setSuccessMsg(`Review from "${deletingItem.name}" deleted.`);
      setDeletingItem(null);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete review');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Customer Reviews & Ratings</h2>
            <p className="text-xs text-[#2C1B13]/70">Manage Google reviews and verified feedback from furniture buyers in Agra.</p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4 text-[#C89B3C]" />
          <span>+ Add Customer Review</span>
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

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white p-5 rounded-2xl border border-[#C89B3C]/30 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-[#C89B3C] mb-3">
                {[...Array(rev.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C89B3C]" />
                ))}
              </div>

              <p className="text-xs text-[#2C1B13]/80 italic leading-relaxed">
                "{rev.reviewText}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EFE6DA] flex items-center justify-between">
              <div>
                <h4 className="font-heading text-sm font-bold text-[#2C1B13]">{rev.customerName}</h4>
                <p className="text-[11px] text-[#2C1B13]/60">{rev.location || 'Agra'}</p>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(rev)}
                  className="p-1.5 rounded-lg bg-[#F8F5EF] text-[#2C1B13] hover:bg-[#C89B3C]"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeletingItem({ id: rev.id, name: rev.customerName })}
                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border-2 border-[#C89B3C] shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#2C1B13] text-[#D9B96A]"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-heading text-xl font-bold text-[#2C1B13] mb-4">
              {editingItem?.id ? 'Edit Customer Review' : 'Add Customer Review'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={editingItem?.customerName || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, customerName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Ankit Sharma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Location / Locality</label>
                  <input
                    type="text"
                    value={editingItem?.location || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. Shamsabad, Agra"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Review Text *</label>
                <textarea
                  rows={3}
                  required
                  value={editingItem?.reviewText || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, reviewText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  placeholder="e.g. Exceptional sofa build quality and very reasonable pricing compared to other Agra showrooms."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Star Rating (1 - 5)</label>
                  <select
                    value={editingItem?.rating || 5}
                    onChange={(e) => setEditingItem({ ...editingItem, rating: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C1B13] uppercase mb-1">Date Tag</label>
                  <input
                    type="text"
                    value={editingItem?.reviewDate || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, reviewDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
                    placeholder="e.g. 2 weeks ago"
                  />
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
                  {isSaving ? 'Saving...' : 'Save Review'}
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
            <h3 className="font-heading text-lg font-bold text-[#2C1B13]">Confirm Review Deletion</h3>
            <p className="text-xs text-[#2C1B13]/80">
              Are you sure you want to permanently delete the review from <span className="font-bold text-[#2C1B13]">"{deletingItem.name}"</span>?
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
                {isSaving ? 'Deleting...' : 'Yes, Delete Review'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
