import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingInput from '../components/swing/SwingInput';
import SwingButton from '../components/swing/SwingButton';
import SwingTable from '../components/swing/SwingTable';
import SwingDialog from '../components/swing/SwingDialog';

interface CategorieFrameProps {
  onBack: () => void;
}

interface Categorie {
  id: number;
  libelle: string;
}

/**
 * CategorieFrame - Gestion des catégories
 * Simule une JFrame Java Swing avec JTable
 * Appelle CategorieController
 */
const CategorieFrame: React.FC<CategorieFrameProps> = ({ onBack }) => {
  const [libelle, setLibelle] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{ title: string; message: string; type: 'info' | 'error' | 'warning' }>({ title: '', message: '', type: 'info' });
  const [showConfirm, setShowConfirm] = useState(false);

  // Données de démonstration
  const [categories, setCategories] = useState<Categorie[]>([
    { id: 1, libelle: 'Entrées' },
    { id: 2, libelle: 'Plats principaux' },
    { id: 3, libelle: 'Desserts' },
    { id: 4, libelle: 'Boissons' },
  ]);

  const showMessage = (title: string, message: string, type: 'info' | 'error' | 'warning' = 'info') => {
    setDialogConfig({ title, message, type });
    setShowDialog(true);
  };

  // CategorieController.ajouter()
  const handleAjouter = () => {
    if (!libelle.trim()) {
      showMessage('Erreur', 'Veuillez saisir un libellé.', 'error');
      return;
    }
    const newId = Math.max(...categories.map(c => c.id), 0) + 1;
    setCategories([...categories, { id: newId, libelle: libelle.trim() }]);
    setLibelle('');
    showMessage('Succès', 'Catégorie ajoutée avec succès.', 'info');
  };

  // CategorieController.modifier()
  const handleModifier = () => {
    if (selectedIndex === -1) {
      showMessage('Erreur', 'Veuillez sélectionner une catégorie.', 'error');
      return;
    }
    if (!libelle.trim()) {
      showMessage('Erreur', 'Veuillez saisir un libellé.', 'error');
      return;
    }
    const updated = [...categories];
    updated[selectedIndex] = { ...updated[selectedIndex], libelle: libelle.trim() };
    setCategories(updated);
    showMessage('Succès', 'Catégorie modifiée avec succès.', 'info');
  };

  // CategorieController.supprimer()
  const handleSupprimer = () => {
    if (selectedIndex === -1) {
      showMessage('Erreur', 'Veuillez sélectionner une catégorie.', 'error');
      return;
    }
    setShowConfirm(true);
  };

  const confirmSupprimer = () => {
    setCategories(categories.filter((_, i) => i !== selectedIndex));
    setSelectedIndex(-1);
    setLibelle('');
    setShowConfirm(false);
    showMessage('Succès', 'Catégorie supprimée.', 'info');
  };

  const handleRowSelect = (row: Categorie, index: number) => {
    setSelectedIndex(index);
    setLibelle(row.libelle);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="📂 Gestion des Catégories" className="w-[800px]" onClose={onBack}>
        <div className="space-y-6">
          {/* Formulaire */}
          <div className="flex gap-4 items-end">
            <SwingInput
              label="Libellé de la catégorie :"
              value={libelle}
              onChange={setLibelle}
              placeholder="Ex: Entrées, Desserts..."
              className="flex-1"
            />
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-2">
            <SwingButton variant="primary" onClick={handleAjouter}>
              Ajouter
            </SwingButton>
            <SwingButton onClick={handleModifier}>
              Modifier
            </SwingButton>
            <SwingButton variant="danger" onClick={handleSupprimer}>
              Supprimer
            </SwingButton>
          </div>

          {/* Table des catégories (JTable) */}
          <SwingTable
            columns={[
              { key: 'id', header: 'ID', width: '100px' },
              { key: 'libelle', header: 'Libellé' }
            ]}
            data={categories}
            onRowSelect={handleRowSelect}
            selectedIndex={selectedIndex}
            className="h-64"
          />

          {/* Bouton retour */}
          <div className="flex justify-end pt-2 border-t border-border">
            <SwingButton onClick={onBack}>
              ← Retour au menu
            </SwingButton>
          </div>
        </div>
      </SwingFrame>

      {/* Dialogs */}
      <SwingDialog
        title={dialogConfig.title}
        message={dialogConfig.message}
        type={dialogConfig.type}
        isOpen={showDialog}
        onClose={() => setShowDialog(false)}
      />

      <SwingDialog
        title="Confirmation"
        message="Voulez-vous vraiment supprimer cette catégorie ?"
        type="confirm"
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmSupprimer}
      />
    </div>
  );
};

export default CategorieFrame;
