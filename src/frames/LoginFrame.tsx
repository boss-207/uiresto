import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingInput from '../components/swing/SwingInput';
import SwingButton from '../components/swing/SwingButton';
import SwingDialog from '../components/swing/SwingDialog';

interface LoginFrameProps {
  onLogin: () => void;
}

/**
 * LoginFrame - Écran de connexion
 * Simule une JFrame de connexion Java Swing
 * Appelle UtilisateurController.login()
 */
const LoginFrame: React.FC<LoginFrameProps> = ({ onLogin }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Simule l'appel à UtilisateurController.login()
  const handleLogin = () => {
    if (!login.trim() || !password.trim()) {
      setErrorMessage('Veuillez remplir tous les champs.');
      setShowError(true);
      return;
    }

    // Simulation : admin/admin pour la démo
    if (login === 'admin' && password === 'admin') {
      // UtilisateurController.login(login, password);
      onLogin();
    } else {
      setErrorMessage('Login ou mot de passe incorrect.');
      setShowError(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="🍽️ Restaurant Manager - Connexion" className="w-[480px]">
        <div className="space-y-6" onKeyPress={handleKeyPress}>
          {/* Logo / Titre */}
          <div className="text-center py-4">
            <div className="text-5xl mb-2">🍴</div>
            <h2 className="text-lg font-semibold text-foreground">
              Gestion de Restaurant
            </h2>
            <p className="text-sm text-muted-foreground">
              Connectez-vous pour accéder au système
            </p>
          </div>

          {/* Formulaire */}
          <div className="space-y-4">
            <SwingInput
              label="Identifiant :"
              value={login}
              onChange={setLogin}
              placeholder="Entrez votre login"
            />
            <SwingInput
              label="Mot de passe :"
              value={password}
              onChange={setPassword}
              type="password"
              placeholder="Entrez votre mot de passe"
            />
          </div>

          {/* Bouton */}
          <div className="flex justify-center pt-2">
            <SwingButton variant="primary" onClick={handleLogin} className="px-8">
              Se connecter
            </SwingButton>
          </div>

          {/* Hint pour la démo */}
          <div className="text-center text-xs text-muted-foreground pt-4 border-t border-border">
            <p>Démo : admin / admin</p>
          </div>
        </div>
      </SwingFrame>

      {/* Dialog d'erreur (JOptionPane) */}
      <SwingDialog
        title="Erreur de connexion"
        message={errorMessage}
        type="error"
        isOpen={showError}
        onClose={() => setShowError(false)}
      />
    </div>
  );
};

export default LoginFrame;
