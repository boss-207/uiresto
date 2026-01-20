import React from 'react';
import SwingFrame from '../components/swing/SwingFrame';

type Screen = 'menu' | 'categories' | 'produits' | 'stock' | 'commandes' | 'statistiques';

interface MenuFrameProps {
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

/**
 * MenuFrame - Menu principal
 * Simule une JFrame de menu Java Swing
 * Navigation vers les différents modules
 */
const MenuFrame: React.FC<MenuFrameProps> = ({ onNavigate, onLogout }) => {
  const menuItems: { label: string; icon: string; screen: Screen }[] = [
    { label: 'Gestion des Catégories', icon: '📂', screen: 'categories' },
    { label: 'Gestion des Produits', icon: '🍕', screen: 'produits' },
    { label: 'Gestion du Stock', icon: '📦', screen: 'stock' },
    { label: 'Commandes Clients', icon: '🛒', screen: 'commandes' },
    { label: 'Statistiques', icon: '📊', screen: 'statistiques' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="🍽️ Restaurant Manager - Menu Principal" className="w-[520px]">
        <div className="space-y-4">
          {/* En-tête */}
          <div className="text-center py-4 border-b border-border">
            <div className="text-4xl mb-2">🍴</div>
            <h2 className="text-xl font-semibold text-foreground">
              Menu Principal
            </h2>
            <p className="text-sm text-muted-foreground">
              Sélectionnez un module
            </p>
          </div>

          {/* Boutons du menu */}
          <div className="space-y-3 py-2">
            {menuItems.map((item) => (
              <button
                key={item.screen}
                onClick={() => onNavigate(item.screen)}
                className="swing-menu-button flex items-center gap-3"
              >
                <span className="text-2xl">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Séparateur */}
          <div className="border-t border-border pt-4">
            <button
              onClick={onLogout}
              className="swing-menu-button flex items-center gap-3 text-destructive"
            >
              <span className="text-2xl">🚪</span>
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </SwingFrame>
    </div>
  );
};

export default MenuFrame;
