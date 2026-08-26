import React from 'react';
import { AskIkoliPanel } from './AskIkoliPanel';
import { X } from 'lucide-react';

interface AskIkoliModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToData: () => void;
}

export const AskIkoliModal: React.FC<AskIkoliModalProps> = ({
  isOpen,
  onClose,
  onNavigateToData,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-[#F6F6F6] rounded-3xl overflow-hidden shadow-2xl border border-black/20">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          title="Close Ask Ikoli"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-2 sm:p-4">
          <AskIkoliPanel
            onNavigateToData={() => {
              onClose();
              onNavigateToData();
            }}
            className="min-h-[540px]"
          />
        </div>
      </div>
    </div>
  );
};
