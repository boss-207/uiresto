import React from 'react';

interface SwingFrameProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
}

/**
 * Composant SwingFrame - Simule une JFrame Java Swing
 * Fenêtre avec barre de titre et contenu
 */
const SwingFrame: React.FC<SwingFrameProps> = ({ title, children, className = '', onClose }) => {
  return (
    <div className={`swing-frame ${className}`}>
      {/* Barre de titre */}
      <div className="swing-frame-header flex items-center justify-between">
        <span>{title}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="w-5 h-5 flex items-center justify-center text-white/80 hover:text-white hover:bg-red-500 rounded-sm text-xs font-bold"
          >
            ✕
          </button>
        )}
      </div>
      {/* Contenu */}
      <div className="swing-panel">
        {children}
      </div>
    </div>
  );
};

export default SwingFrame;
