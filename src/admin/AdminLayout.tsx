import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSite } from '../context/SiteContext';
import { DashboardOverview } from './DashboardOverview';
import { WebsiteSettingsManager } from './WebsiteSettingsManager';
import { BusinessInfoManager } from './BusinessInfoManager';
import { HomepageManager } from './HomepageManager';
import { GalleryManager } from './GalleryManager';
import { VideosManager } from './VideosManager';
import { ReviewsManager } from './ReviewsManager';
import { NavigationManager } from './NavigationManager';
import { SocialMediaManager } from './SocialMediaManager';
import { MessagesManager } from './MessagesManager';
import { AccountManager } from './AccountManager';

import {
  LayoutDashboard,
  Globe,
  Building2,
  Layout,
  Image as ImageIcon,
  Film,
  Star,
  Menu as MenuIcon,
  Share2,
  Mail,
  KeyRound,
  LogOut,
  ExternalLink,
  X,
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { logout } = useAuth();
  const { siteData } = useSite();
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const unreadMessagesCount = siteData?.contactMessages?.filter((m) => m.status === 'unread').length || 0;

  const tabs = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'settings', label: 'Website & SEO', icon: Globe },
    { id: 'business-info', label: 'Showroom Details', icon: Building2 },
    { id: 'hero', label: 'Hero Banner', icon: Layout },
    { id: 'gallery', label: 'Photo Gallery', icon: ImageIcon },
    { id: 'videos', label: 'Showroom Videos', icon: Film },
    { id: 'reviews', label: 'Customer Reviews', icon: Star },
    { id: 'navigation', label: 'Header Navigation', icon: MenuIcon },
    { id: 'social', label: 'Social Media', icon: Share2 },
    { id: 'messages', label: 'Contact Enquiries', icon: Mail, badge: unreadMessagesCount },
    { id: 'account', label: 'Admin Credentials', icon: KeyRound },
  ];

  const renderActiveContent = () => {
    switch (activeTab) {
      case 'overview': return <DashboardOverview setActiveTab={setActiveTab} />;
      case 'settings': return <WebsiteSettingsManager />;
      case 'business-info': return <BusinessInfoManager />;
      case 'hero': return <HomepageManager />;
      case 'gallery': return <GalleryManager />;
      case 'videos': return <VideosManager />;
      case 'reviews': return <ReviewsManager />;
      case 'navigation': return <NavigationManager />;
      case 'social': return <SocialMediaManager />;
      case 'messages': return <MessagesManager />;
      case 'account': return <AccountManager />;
      default: return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#2C1B13] flex flex-col lg:flex-row font-sans">
      
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-[#2C1B13] text-white p-4 border-b-2 border-[#C89B3C] flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#4A2C1A] border border-[#C89B3C] flex items-center justify-center text-[#C89B3C] font-bold text-xs">
            KS
          </div>
          <span className="font-heading font-bold text-sm text-[#D9B96A]">Admin CMS</span>
        </div>

        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-2 rounded-lg bg-[#4A2C1A] text-[#D9B96A]"
        >
          {isMobileSidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed lg:sticky top-0 bottom-0 left-0 z-50 w-72 bg-[#2C1B13] text-white border-r-2 border-[#C89B3C] flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 overflow-y-auto max-h-[calc(100vh-80px)] scrollbar-none space-y-6">
          {/* Brand Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-[#C89B3C]/20">
            <div className="w-10 h-10 rounded-full bg-[#4A2C1A] border-2 border-[#C89B3C] flex items-center justify-center text-[#C89B3C] font-bold text-base shadow">
              KS
            </div>
            <div>
              <h1 className="font-heading text-sm font-bold text-white leading-tight">
                Shri Khatu Shyam
              </h1>
              <span className="text-[10px] text-[#C89B3C] uppercase tracking-wider block">
                CMS Control Panel
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#C89B3C] text-[#2C1B13] shadow-md'
                      : 'text-[#EFE6DA]/80 hover:bg-[#4A2C1A] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#2C1B13]' : 'text-[#C89B3C]'}`} />
                    <span>{tab.label}</span>
                  </div>

                  {tab.badge && tab.badge > 0 ? (
                    <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-black">
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-4 bg-[#1E120C] border-t border-[#C89B3C]/20 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl bg-[#4A2C1A] text-[#D9B96A] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#C89B3C] hover:text-[#2C1B13] transition-colors"
          >
            <span>Public Site Preview</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={logout}
            className="w-full py-2.5 rounded-xl bg-red-950/60 text-red-300 hover:bg-red-800 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-red-800/40"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-7xl mx-auto w-full overflow-x-hidden">
        {renderActiveContent()}
      </main>

    </div>
  );
};
