import React from 'react';
import SwingFrame from './SwingFrame';
import SwingButton from './SwingButton';

interface SwingDialogProps {
  title: string;
  message: string;
  type?: 'info' | 'warning' | 'error' | 'confirm';
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
}

/**
 * Composant SwingDialog - Simule un JOptionPane Java Swing
 * Boîte de dialogue modale
 */
const SwingDialog: React.FC<SwingDialogProps> = ({
  title,
  message,
  type = 'info',
  isOpen,
  onClose,
  onConfirm
}) => {
  if (!isOpen) return null;

  const icons = {
    info: '🔵',
    warning: '⚠️',
    error: '❌',
    confirm: '❓'
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="swing-frame min-w-[300px] max-w-[400px]">
        <div className="swing-frame-header">{title}</div>
        <div className="swing-panel">
          <div className="flex gap-4 items-start mb-6">
            <span className="text-3xl">{icons[type]}</span>
            <p className="text-sm text-foreground pt-1">{message}</p>
          </div>
          <div className="flex justify-center gap-2">
            {type === 'confirm' ? (
              <>
                <SwingButton variant="primary" onClick={onConfirm}>
                  Oui
                </SwingButton>
                <SwingButton onClick={onClose}>Non</SwingButton>
              </>
            ) : (
              <SwingButton variant="primary" onClick={onClose}>
                OK
              </SwingButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwingDialog;
