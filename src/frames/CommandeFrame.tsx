import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingInput from '../components/swing/SwingInput';
import SwingButton from '../components/swing/SwingButton';
import SwingTable from '../components/swing/SwingTable';
import SwingComboBox from '../components/swing/SwingComboBox';
import SwingDialog from '../components/swing/SwingDialog';

interface CommandeFrameProps {
  onBack: () => void;
}

interface LigneCommande {
  id: number;
  produit: string;
  prixUnitaire: number;
  quantite: number;
  sousTotal: number;
}

/**
 * CommandeFrame - Gestion des commandes
 * Simule une JFrame Java Swing pour créer des commandes
 * Appelle CommandeController
 */
const CommandeFrame: React.FC<CommandeFrameProps> = ({ onBack }) => {
  const [produitId, setProduitId] = useState('');
  const [quantite, setQuantite] = useState('1');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{ title: string; message: string; type: 'info' | 'error' | 'warning' }>({ title: '', message: '', type: 'info' });
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'valider' | 'annuler'>('valider');

  const produits = [
    { value: '1', label: 'Pizza Margherita', prix: 12.50 },
    { value: '2', label: 'Salade César', prix: 8.90 },
    { value: '3', label: 'Tiramisu', prix: 6.50 },
    { value: '4', label: 'Coca-Cola', prix: 3.00 },
    { value: '5', label: 'Spaghetti Bolognaise', prix: 11.00 },
    { value: '6', label: 'Crème brûlée', prix: 7.00 },
  ];

  const [lignes, setLignes] = useState<LigneCommande[]>([]);

  const total = lignes.reduce((sum, l) => sum + l.sousTotal, 0);

  const showMessage = (title: string, message: string, type: 'info' | 'error' | 'warning' = 'info') => {
    setDialogConfig({ title, message, type });
    setShowDialog(true);
  };

  // CommandeController.ajouterLigne()
  const handleAjouterLigne = () => {
    if (!produitId || !quantite || parseInt(quantite) <= 0) {
      showMessage('Erreur', 'Veuillez sélectionner un produit et une quantité valide.', 'error');
      return;
    }

    const produit = produits.find(p => p.value === produitId);
    if (!produit) return;

    // Vérifier si le produit existe déjà
    const existingIndex = lignes.findIndex(l => l.produit === produit.label);
    if (existingIndex !== -1) {
      const updated = [...lignes];
      updated[existingIndex].quantite += parseInt(quantite);
      updated[existingIndex].sousTotal = updated[existingIndex].quantite * updated[existingIndex].prixUnitaire;
      setLignes(updated);
    } else {
      const newId = Math.max(...lignes.map(l => l.id), 0) + 1;
      const qte = parseInt(quantite);
      setLignes([...lignes, {
        id: newId,
        produit: produit.label,
        prixUnitaire: produit.prix,
        quantite: qte,
        sousTotal: produit.prix * qte
      }]);
    }

    setProduitId('');
    setQuantite('1');
  };

  // CommandeController.supprimerLigne()
  const handleSupprimerLigne = () => {
    if (selectedIndex === -1) {
      showMessage('Erreur', 'Veuillez sélectionner une ligne.', 'error');
      return;
    }
    setLignes(lignes.filter((_, i) => i !== selectedIndex));
    setSelectedIndex(-1);
  };

  // CommandeController.valider()
  const handleValider = () => {
    if (lignes.length === 0) {
      showMessage('Erreur', 'La commande est vide.', 'error');
      return;
    }
    setConfirmAction('valider');
    setShowConfirm(true);
  };

  // CommandeController.annuler()
  const handleAnnuler = () => {
    if (lignes.length === 0) {
      onBack();
      return;
    }
    setConfirmAction('annuler');
    setShowConfirm(true);
  };

  const confirmValider = () => {
    setShowConfirm(false);
    showMessage('Succès', `Commande validée ! Total: ${total.toFixed(2)} €`, 'info');
    setLignes([]);
    setSelectedIndex(-1);
  };

  const confirmAnnuler = () => {
    setShowConfirm(false);
    setLignes([]);
    setSelectedIndex(-1);
    showMessage('Information', 'Commande annulée.', 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="🛒 Nouvelle Commande" className="w-[1000px]" onClose={onBack}>
        <div className="space-y-6">
          {/* Ajout de produit */}
          <div className="flex gap-6 items-end">
            <SwingComboBox
              label="Produit :"
              value={produitId}
              onChange={setProduitId}
              options={produits.map(p => ({ value: p.value, label: `${p.label} - ${p.prix.toFixed(2)} €` }))}
              className="flex-1"
            />
            <SwingInput
              label="Quantité :"
              value={quantite}
              onChange={setQuantite}
              type="number"
              className="w-32"
            />
            <SwingButton variant="primary" onClick={handleAjouterLigne}>
              + Ajouter à la commande
            </SwingButton>
          </div>

          {/* Table des lignes de commande */}
          <div>
            <h3 className="swing-label mb-3 text-base font-semibold">Lignes de commande :</h3>
            <SwingTable
              columns={[
                { key: 'produit', header: 'Produit' },
                { key: 'prixUnitaire', header: 'Prix unitaire', width: '150px' },
                { key: 'quantite', header: 'Quantité', width: '100px' },
                { key: 'sousTotal', header: 'Sous-total', width: '150px' }
              ]}
              data={lignes.map(l => ({
                ...l,
                prixUnitaire: l.prixUnitaire.toFixed(2) + ' €',
                sousTotal: l.sousTotal.toFixed(2) + ' €'
              }))}
              onRowSelect={(_, index) => setSelectedIndex(index)}
              selectedIndex={selectedIndex}
              className="h-64"
            />
          </div>

          {/* Bouton supprimer ligne */}
          <div className="flex gap-2">
            <SwingButton variant="danger" onClick={handleSupprimerLigne}>
              Supprimer ligne
            </SwingButton>
          </div>

          {/* Total */}
          <div className="flex justify-end p-3 bg-muted rounded-sm border-2 border-t-gray-400 border-l-gray-400 border-r-white border-b-white">
            <span className="text-xl font-bold">
              TOTAL : <span className="text-primary">{total.toFixed(2)} €</span>
            </span>
          </div>

          {/* Boutons de validation */}
          <div className="flex justify-between pt-2 border-t border-border">
            <SwingButton onClick={handleAnnuler}>
              ❌ Annuler commande
            </SwingButton>
            <div className="flex gap-2">
              <SwingButton onClick={onBack}>
                ← Retour
              </SwingButton>
              <SwingButton variant="primary" onClick={handleValider}>
                ✓ Valider commande
              </SwingButton>
            </div>
          </div>
        </div>
      </SwingFrame>

      <SwingDialog
        title={dialogConfig.title}
        message={dialogConfig.message}
        type={dialogConfig.type}
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
      />

      <SwingDialog
        title="Confirmation"
        message={confirmAction === 'valider' 
          ? `Valider la commande pour un total de ${total.toFixed(2)} € ?`
          : 'Annuler la commande en cours ?'}
        type="confirm"
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmAction === 'valider' ? confirmValider : confirmAnnuler}
      />
    </div>
  );
};

export default CommandeFrame;
