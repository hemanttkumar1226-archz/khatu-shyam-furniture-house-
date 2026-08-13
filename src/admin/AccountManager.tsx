import React, { useState } from 'react';
import { updateAdminCredentials } from '../lib/api';
import { UserCheck, KeyRound, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export const AccountManager: React.FC = () => {
  const [form, setForm] = useState({
    username: 'shrikhatushyam',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username || !form.currentPassword || !form.newPassword) {
      setErrorMsg('Please fill in all required password fields.');
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setErrorMsg('New password and confirm password do not match.');
      return;
    }

    try {
      setIsSaving(true);
      setErrorMsg(null);
      await updateAdminCredentials(form.username, form.currentPassword, form.newPassword);
      setSuccessMsg('Admin credentials updated successfully!');
      setForm({ username: form.username, currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update credentials');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#C89B3C]/30 shadow-md max-w-2xl">
      <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#EFE6DA]">
        <div className="p-3 rounded-xl bg-[#2C1B13] text-[#C89B3C]">
          <KeyRound className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-[#2C1B13]">Admin Account Credentials</h2>
          <p className="text-xs text-[#2C1B13]/70">Change login username and admin dashboard password.</p>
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
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Admin Username</label>
          <input
            type="text"
            required
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Current Password *</label>
          <input
            type="password"
            required
            value={form.currentPassword}
            onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="Enter current password"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">New Password *</label>
          <input
            type="password"
            required
            value={form.newPassword}
            onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="Enter new password"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider mb-1">Confirm New Password *</label>
          <input
            type="password"
            required
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C]"
            placeholder="Re-enter new password"
          />
        </div>

        <div className="pt-4 border-t border-[#EFE6DA]">
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center gap-2 shadow-lg"
          >
            <Save className="w-4 h-4 text-[#C89B3C]" />
            <span>{isSaving ? 'Updating...' : 'Update Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
