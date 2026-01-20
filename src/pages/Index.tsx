import React, { useState } from 'react';
import LoginFrame from '../frames/LoginFrame';
import MenuFrame from '../frames/MenuFrame';
import CategorieFrame from '../frames/CategorieFrame';
import ProduitFrame from '../frames/ProduitFrame';
import StockFrame from '../frames/StockFrame';
import CommandeFrame from '../frames/CommandeFrame';
import StatistiqueFrame from '../frames/StatistiqueFrame';

type Screen = 'login' | 'menu' | 'categories' | 'produits' | 'stock' | 'commandes' | 'statistiques';

/**
 * Application principale - Gestion de Restaurant
 * Maquette interactive simulant une application Java Swing
 * Architecture MVC : View uniquement (Controllers simulés)
 */
const Index: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');

  // Navigation entre les écrans
  const handleLogin = () => setCurrentScreen('menu');
  const handleLogout = () => setCurrentScreen('login');
  const handleNavigate = (screen: Screen) => setCurrentScreen(screen);
  const handleBackToMenu = () => setCurrentScreen('menu');

  // Rendu de l'écran actif
  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginFrame onLogin={handleLogin} />;
      case 'menu':
        return <MenuFrame onNavigate={handleNavigate} onLogout={handleLogout} />;
      case 'categories':
        return <CategorieFrame onBack={handleBackToMenu} />;
      case 'produits':
        return <ProduitFrame onBack={handleBackToMenu} />;
      case 'stock':
        return <StockFrame onBack={handleBackToMenu} />;
      case 'commandes':
        return <CommandeFrame onBack={handleBackToMenu} />;
      case 'statistiques':
        return <StatistiqueFrame onBack={handleBackToMenu} />;
      default:
        return <LoginFrame onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
    </div>
  );
};

export default Index;
