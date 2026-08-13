import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FullSiteData } from '../types';
import { fetchPublicData, fetchAdminData } from '../lib/api';
import { useAuth } from './AuthContext';

interface SiteContextType {
  siteData: FullSiteData | null;
  isLoading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedProductModal: any | null;
  setSelectedProductModal: (prod: any | null) => void;
  isEnquiryModalOpen: boolean;
  setIsEnquiryModalOpen: (open: boolean) => void;
  enquiryPreFillProduct?: string;
  setEnquiryPreFillProduct: (name?: string) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [siteData, setSiteData] = useState<FullSiteData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProductModal, setSelectedProductModal] = useState<any | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState<boolean>(false);
  const [enquiryPreFillProduct, setEnquiryPreFillProduct] = useState<string | undefined>(undefined);

  const refreshData = useCallback(async () => {
    try {
      setError(null);
      let data: FullSiteData;
      if (isAuthenticated) {
        data = await fetchAdminData();
      } else {
        data = await fetchPublicData();
      }
      setSiteData(data);
    } catch (err: any) {
      console.error('Error fetching site data:', err);
      setError(err.message || 'Failed to sync with backend server');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <SiteContext.Provider
      value={{
        siteData,
        isLoading,
        error,
        refreshData,
        selectedCategory,
        setSelectedCategory,
        selectedProductModal,
        setSelectedProductModal,
        isEnquiryModalOpen,
        setIsEnquiryModalOpen,
        enquiryPreFillProduct,
        setEnquiryPreFillProduct,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within a SiteProvider');
  return ctx;
};
