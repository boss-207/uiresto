import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingInput from '../components/swing/SwingInput';
import SwingButton from '../components/swing/SwingButton';
import SwingTable from '../components/swing/SwingTable';
import SwingComboBox from '../components/swing/SwingComboBox';
import SwingDialog from '../components/swing/SwingDialog';

interface StockFrameProps {
  onBack: () => void;
}

interface Mouvement {
  id: number;
  date: string;
  produit: string;
  type: 'Entrée' | 'Sortie';
  quantite: number;
  motif: string;
}

/**
 * StockFrame - Gestion du stock
 * Simule une JFrame Java Swing pour les mouvements de stock
 * Appelle MouvementStockController
 */
const StockFrame: React.FC<StockFrameProps> = ({ onBack }) => {
  const [produitId, setProduitId] = useState('');
  const [quantite, setQuantite] = useState('');
  const [motif, setMotif] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{ title: string; message: string; type: 'info' | 'error' | 'warning' }>({ title: '', message: '', type: 'info' });

  const produits = [
    { value: '1', label: 'Pizza Margherita (Stock: 25)' },
    { value: '2', label: 'Salade César (Stock: 15)' },
    { value: '3', label: 'Tiramisu (Stock: 2)' },
    { value: '4', label: 'Coca-Cola (Stock: 50)' },
  ];

  const [mouvements, setMouvements] = useState<Mouvement[]>([
    { id: 1, date: '2024-01-15 10:30', produit: 'Pizza Margherita', type: 'Entrée', quantite: 20, motif: 'Livraison fournisseur' },
    { id: 2, date: '2024-01-15 14:00', produit: 'Coca-Cola', type: 'Entrée', quantite: 48, motif: 'Réapprovisionnement' },
    { id: 3, date: '2024-01-16 09:15', produit: 'Tiramisu', type: 'Sortie', quantite: 5, motif: 'Péremption' },
    { id: 4, date: '2024-01-16 12:00', produit: 'Salade César', type: 'Sortie', quantite: 3, motif: 'Vente directe' },
  ]);

  const showMessage = (title: string, message: string, type: 'info' | 'error' | 'warning' = 'info') => {
    setDialogConfig({ title, message, type });
    setShowDialog(true);
  };

  const clearForm = () => {
    setProduitId('');
    setQuantite('');
    setMotif('');
  };

  const addMouvement = (type: 'Entrée' | 'Sortie') => {
    if (!produitId || !quantite || !motif.trim()) {
      showMessage('Erreur', 'Veuillez remplir tous les champs.', 'error');
      return;
    }

    const produit = produits.find(p => p.value === produitId)?.label.split(' (')[0] || '';
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 16).replace('T', ' ');
    
    const newId = Math.max(...mouvements.map(m => m.id), 0) + 1;
    const newMouvement: Mouvement = {
      id: newId,
      date: dateStr,
      produit,
      type,
      quantite: parseInt(quantite),
      motif: motif.trim()
    };

    setMouvements([newMouvement, ...mouvements]);
    clearForm();
    showMessage('Succès', `${type} de stock enregistrée.`, 'info');
  };

  // MouvementStockController.entree()
  const handleEntree = () => addMouvement('Entrée');

  // MouvementStockController.sortie()
  const handleSortie = () => addMouvement('Sortie');

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="📦 Gestion du Stock" className="w-[1100px]" onClose={onBack}>
        <div className="space-y-6">
          {/* Formulaire */}
          <div className="grid grid-cols-3 gap-6">
            <SwingComboBox
              label="Produit :"
              value={produitId}
              onChange={setProduitId}
              options={produits}
            />
            <SwingInput
              label="Quantité :"
              value={quantite}
              onChange={setQuantite}
              type="number"
              placeholder="0"
            />
            <SwingInput
              label="Motif :"
              value={motif}
              onChange={setMotif}
              placeholder="Ex: Livraison, Péremption..."
            />
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-2">
            <SwingButton variant="primary" onClick={handleEntree}>
              📥 Entrée de stock
            </SwingButton>
            <SwingButton variant="danger" onClick={handleSortie}>
              📤 Sortie de stock
            </SwingButton>
            <SwingButton onClick={clearForm}>
              Effacer
            </SwingButton>
          </div>

          {/* Historique des mouvements */}
          <div className="pt-4">
            <h3 className="swing-label mb-3 text-base font-semibold">Historique des mouvements :</h3>
            <SwingTable
              columns={[
                { key: 'id', header: 'ID', width: '80px' },
                { key: 'date', header: 'Date/Heure', width: '180px' },
                { key: 'produit', header: 'Produit' },
                { key: 'type', header: 'Type', width: '100px' },
                { key: 'quantite', header: 'Quantité', width: '100px' },
                { key: 'motif', header: 'Motif' }
              ]}
              data={mouvements}
              className="h-80"
            />
          </div>

          {/* Bouton retour */}
          <div className="flex justify-end pt-2 border-t border-border">
            <SwingButton onClick={onBack}>
              ← Retour au menu
            </SwingButton>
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
    </div>
  );
};

export default StockFrame;
