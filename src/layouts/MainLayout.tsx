import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';
import WhatsAppOrderModal from '../components/WhatsAppOrderModal';

export const MainLayout: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState<boolean>(false);
  const [selectedMedicineForModal, setSelectedMedicineForModal] = useState<string>('');

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOpenWhatsAppModalWithMedicine = (medName?: string) => {
    if (medName) {
      setSelectedMedicineForModal(medName);
    } else {
      setSelectedMedicineForModal('');
    }
    setIsWhatsAppModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenWhatsAppModal={() => handleOpenWhatsAppModalWithMedicine()}
      />

      <main className="flex-grow">
        <Outlet context={{ openWhatsAppOrderModal: handleOpenWhatsAppModalWithMedicine }} />
      </main>

      <Footer />

      <FloatingActions onOpenWhatsAppModal={() => handleOpenWhatsAppModalWithMedicine()} />

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        prefilledMedicine={selectedMedicineForModal}
      />
    </div>
  );
};

export default MainLayout;
