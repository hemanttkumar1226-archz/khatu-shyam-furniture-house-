import React, { useState, useEffect } from 'react';
import { SiteProvider } from './context/SiteContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { VideosSection } from './components/VideosSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { EnquiryModal } from './components/EnquiryModal';

import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';

const MainPublicWebsite: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#2C1B13] font-sans selection:bg-[#C89B3C] selection:text-[#2C1B13] overflow-x-hidden w-full relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <VideosSection />
        <WhyChooseUs />
        <Process />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <EnquiryModal />
    </div>
  );
};

const AdminRouter: React.FC = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AdminLayout /> : <AdminLogin />;
};

export const AppContent: React.FC = () => {
  const [isAdminRoute, setIsAdminRoute] = useState(false);

  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname;
      setIsAdminRoute(path.startsWith('/admin'));
    };

    checkRoute();
    window.addEventListener('popstate', checkRoute);
    return () => window.removeEventListener('popstate', checkRoute);
  }, []);

  if (isAdminRoute) {
    return <AdminRouter />;
  }

  return <MainPublicWebsite />;
};

export function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <AppContent />
      </SiteProvider>
    </AuthProvider>
  );
}

export default App;
