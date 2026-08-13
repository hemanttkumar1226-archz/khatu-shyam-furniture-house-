import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { markMessageRead, deleteMessage } from '../lib/api';
import { Mail, Phone, MessageCircle, CheckCircle2, Trash2, MailOpen, AlertCircle } from 'lucide-react';

export const MessagesManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const messages = siteData?.contactMessages || [];

  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredMessages = messages.filter((m) => {
    if (filter === 'unread') return m.status === 'unread';
    if (filter === 'read') return m.status === 'read';
    return true;
  });

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'unread' ? 'read' : 'unread';
      await markMessageRead(id, newStatus as 'read' | 'unread');
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update message status');
    }
  };

  const [deletingItem, setDeletingItem] = useState<{ id: string; name: string } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      setIsDeleting(true);
      setErrorMsg(null);
      await deleteMessage(deletingItem.id);
      setSuccessMsg(`Enquiry from "${deletingItem.name}" deleted.`);
      setDeletingItem(null);
      await refreshData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete message');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Customer Contact Enquiries</h2>
            <p className="text-xs text-[#2C1B13]/70">Messages received from website visitors interested in sofas, beds, and custom furniture.</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              filter === 'all' ? 'bg-[#2C1B13] text-[#D9B96A]' : 'bg-[#EFE6DA] text-[#2C1B13]'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              filter === 'unread' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700'
            }`}
          >
            Unread ({messages.filter((m) => m.status === 'unread').length})
          </button>
        </div>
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

      {filteredMessages.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#C89B3C]/30 text-[#2C1B13]/60 text-sm">
          No enquiries matching current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((msg) => {
            const cleanPhone = msg.phone.replace(/[^0-9]/g, '');
            const whatsappUrl = `https://wa.me/91${cleanPhone}?text=Hello%20${encodeURIComponent(msg.name)},%20thank%20you%20for%20enquiring%20with%20Shri%20Khatu%20Shyam%20Furniture%20House.`;

            return (
              <div
                key={msg.id}
                className={`p-6 rounded-2xl border shadow-md transition-all ${
                  msg.status === 'unread'
                    ? 'bg-white border-[#C89B3C] ring-2 ring-[#C89B3C]/20'
                    : 'bg-[#F8F5EF] border-[#EFE6DA]'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-[#EFE6DA]">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-lg font-bold text-[#2C1B13]">{msg.name}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#4A2C1A]/10 text-[#4A2C1A] text-xs font-bold uppercase">
                      {msg.requirement}
                    </span>
                    {msg.status === 'unread' && (
                      <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase">
                        New
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-[#2C1B13]/50">{msg.dateSubmitted}</span>
                </div>

                <p className="text-sm text-[#2C1B13] leading-relaxed mb-4">{msg.message}</p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
                  <div className="flex items-center gap-4 text-[#2C1B13]/80">
                    <span className="flex items-center gap-1 font-semibold">
                      <Phone className="w-3.5 h-3.5 text-[#C89B3C]" />
                      {msg.phone}
                    </span>
                    {msg.email && <span>{msg.email}</span>}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${msg.phone}`}
                      className="px-3 py-1.5 rounded-lg bg-[#4A2C1A] text-white font-bold hover:bg-[#2C1B13] transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3 text-[#C89B3C]" />
                      <span>Call</span>
                    </a>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#2F7D5B] text-white font-bold hover:bg-[#256348] transition-colors flex items-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      onClick={() => handleToggleStatus(msg.id, msg.status)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#C89B3C]/40 text-[#2C1B13] font-bold hover:bg-[#C89B3C] flex items-center gap-1"
                    >
                      <MailOpen className="w-3 h-3" />
                      <span>{msg.status === 'unread' ? 'Mark Read' : 'Mark Unread'}</span>
                    </button>

                    <button
                      onClick={() => setDeletingItem({ id: msg.id, name: msg.name })}
                      className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border-2 border-red-500 shadow-2xl space-y-4">
            <h3 className="font-heading text-lg font-bold text-[#2C1B13]">Confirm Enquiry Deletion</h3>
            <p className="text-xs text-[#2C1B13]/80">
              Are you sure you want to permanently delete the contact enquiry from <span className="font-bold text-[#2C1B13]">"{deletingItem.name}"</span>?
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
                disabled={isDeleting}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-xs hover:bg-red-700"
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete Enquiry'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
