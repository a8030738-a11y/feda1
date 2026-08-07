import React from 'react';
import { Course, Language } from '../types';
import { AdminDashboard } from './AdminDashboard';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  courses?: Course[];
  onOpenBrandModal?: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  lang,
  courses,
  onOpenBrandModal
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-6xl my-8">
        <AdminDashboard
          lang={lang}
          onClose={onClose}
          isStandaloneRoute={false}
          onOpenBrandModal={onOpenBrandModal}
          courses={courses}
        />
      </div>
    </div>
  );
};
