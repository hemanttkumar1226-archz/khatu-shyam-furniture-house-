import React from 'react';
import { useSite } from '../context/SiteContext';
import { Image as ImageIcon, Star, Mail, ArrowUpRight, Plus, ExternalLink, CheckCircle } from 'lucide-react';

interface Props {
  setActiveTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<Props> = ({ setActiveTab }) => {
  const { siteData } = useSite();

  const galleryCount = siteData?.gallery?.length || 0;
  const reviewsCount = siteData?.reviews?.length || 0;
  const messages = siteData?.contactMessages || [];
  const unreadMessagesCount = messages.filter((m) => m.status === 'unread').length;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-[#2C1B13] via-[#4A2C1A] to-[#2C1B13] text-white border-2 border-[#C89B3C] shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <span className="text-xs text-[#D9B96A] font-semibold uppercase tracking-wider">CMS Control Panel</span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-1">
            Welcome to Shri Khatu Shyam Furniture CMS
          </h2>
          <p className="text-sm text-[#EFE6DA]/80 mt-1 max-w-xl">
            Manage your public website content, showroom gallery, customer reviews, and enquiries in real time.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3 rounded-xl bg-[#C89B3C] text-[#2C1B13] font-bold text-xs uppercase tracking-wider hover:bg-[#D9B96A] transition-colors flex items-center gap-2 shadow-md shrink-0"
        >
          <span>Preview Public Site</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div
          onClick={() => setActiveTab('gallery')}
          className="p-5 rounded-2xl bg-white border border-[#C89B3C]/30 shadow-md hover:shadow-xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="p-3 rounded-xl bg-[#4A2C1A]/10 text-[#4A2C1A] group-hover:bg-[#C89B3C] group-hover:text-[#2C1B13] transition-colors">
              <ImageIcon className="w-6 h-6" />
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#C89B3C]" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold font-heading text-[#2C1B13]">{galleryCount}</span>
            <span className="block text-xs font-bold text-[#2C1B13]/60 uppercase tracking-wider mt-0.5">
              Gallery Images
            </span>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('reviews')}
          className="p-5 rounded-2xl bg-white border border-[#C89B3C]/30 shadow-md hover:shadow-xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="p-3 rounded-xl bg-[#4A2C1A]/10 text-[#4A2C1A] group-hover:bg-[#C89B3C] group-hover:text-[#2C1B13] transition-colors">
              <Star className="w-6 h-6" />
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#C89B3C]" />
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold font-heading text-[#2C1B13]">{reviewsCount}</span>
            <span className="block text-xs font-bold text-[#2C1B13]/60 uppercase tracking-wider mt-0.5">
              Customer Reviews
            </span>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('messages')}
          className="p-5 rounded-2xl bg-[#2C1B13] text-white border border-[#C89B3C] shadow-md hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="p-3 rounded-xl bg-[#C89B3C]/20 text-[#D9B96A]">
              <Mail className="w-6 h-6" />
            </span>
            {unreadMessagesCount > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-red-500 text-white font-bold text-[10px] uppercase">
                {unreadMessagesCount} New
              </span>
            )}
          </div>
          <div className="mt-4">
            <span className="text-3xl font-bold font-heading text-[#D9B96A]">{messages.length}</span>
            <span className="block text-xs font-bold text-[#EFE6DA]/70 uppercase tracking-wider mt-0.5">
              Contact Enquiries
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Contact Enquiries */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#EFE6DA]">
            <h3 className="font-heading text-lg font-bold text-[#2C1B13]">
              Recent Contact Enquiries
            </h3>
            <button
              onClick={() => setActiveTab('messages')}
              className="text-xs font-bold text-[#4A2C1A] hover:text-[#C89B3C]"
            >
              View All Enquiries &rarr;
            </button>
          </div>

          {messages.length === 0 ? (
            <p className="text-sm text-[#2C1B13]/60 py-8 text-center">No customer enquiries received yet.</p>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 5).map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#2C1B13]">{msg.name}</span>
                      <span className="text-xs text-[#2C1B13]/60">({msg.phone})</span>
                      {msg.status === 'unread' && (
                        <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">Unread</span>
                      )}
                    </div>
                    <p className="text-xs text-[#2C1B13]/80 mt-1 line-clamp-1">
                      <span className="font-semibold text-[#4A2C1A]">{msg.requirement}:</span> {msg.message}
                    </p>
                  </div>

                  <span className="text-[11px] text-[#2C1B13]/50 shrink-0">{msg.dateSubmitted}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions Box */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#C89B3C]/30 shadow-md space-y-4">
          <h3 className="font-heading text-lg font-bold text-[#2C1B13] pb-3 border-b border-[#EFE6DA]">
            Quick Actions
          </h3>

          <button
            onClick={() => setActiveTab('reviews')}
            className="w-full p-3.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] font-bold text-xs uppercase tracking-wider hover:bg-[#4A2C1A] transition-colors flex items-center justify-between"
          >
            <span>+ Add Customer Review</span>
            <Plus className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className="w-full p-3.5 rounded-xl bg-[#EFE6DA] text-[#2C1B13] font-bold text-xs uppercase tracking-wider hover:bg-[#C89B3C] transition-colors flex items-center justify-between"
          >
            <span>+ Upload Gallery Photo</span>
            <Plus className="w-4 h-4" />
          </button>

          <button
            onClick={() => setActiveTab('business-info')}
            className="w-full p-3.5 rounded-xl bg-white border border-[#C89B3C] text-[#2C1B13] font-bold text-xs uppercase tracking-wider hover:bg-[#F8F5EF] transition-colors flex items-center justify-between"
          >
            <span>Edit Business Info</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
