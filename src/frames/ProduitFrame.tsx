import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingInput from '../components/swing/SwingInput';
import SwingButton from '../components/swing/SwingButton';
import SwingTable from '../components/swing/SwingTable';
import SwingComboBox from '../components/swing/SwingComboBox';
import SwingDialog from '../components/swing/SwingDialog';

interface ProduitFrameProps {
  onBack: () => void;
}

interface Produit {
  id: number;
  nom: string;
  prix: number;
  stock: number;
  seuil: number;
  categorie: string;
}

/**
 * ProduitFrame - Gestion des produits
 * Simule une JFrame Java Swing avec formulaire complet
 * Appelle ProduitController
 */
const ProduitFrame: React.FC<ProduitFrameProps> = ({ onBack }) => {
  const [nom, setNom] = useState('');
  const [prix, setPrix] = useState('');
  const [stock, setStock] = useState('');
  const [seuil, setSeuil] = useState('');
  const [categorieId, setCategorieId] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogConfig, setDialogConfig] = useState<{ title: string; message: string; type: 'info' | 'error' | 'warning' }>({ title: '', message: '', type: 'info' });
  const [showConfirm, setShowConfirm] = useState(false);

  const categories = [
    { value: '1', label: 'Entrées' },
    { value: '2', label: 'Plats principaux' },
    { value: '3', label: 'Desserts' },
    { value: '4', label: 'Boissons' },
  ];

  const [produits, setProduits] = useState<Produit[]>([
    { id: 1, nom: 'Pizza Margherita', prix: 12.50, stock: 25, seuil: 5, categorie: 'Plats principaux' },
    { id: 2, nom: 'Salade César', prix: 8.90, stock: 15, seuil: 3, categorie: 'Entrées' },
    { id: 3, nom: 'Tiramisu', prix: 6.50, stock: 2, seuil: 5, categorie: 'Desserts' },
    { id: 4, nom: 'Coca-Cola', prix: 3.00, stock: 50, seuil: 10, categorie: 'Boissons' },
  ]);

  const showMessage = (title: string, message: string, type: 'info' | 'error' | 'warning' = 'info') => {
    setDialogConfig({ title, message, type });
    setShowDialog(true);
  };

  const clearForm = () => {
    setNom('');
    setPrix('');
    setStock('');
    setSeuil('');
    setCategorieId('');
    setSelectedIndex(-1);
  };

  // ProduitController.ajouter()
  const handleAjouter = () => {
    if (!nom.trim() || !prix || !stock || !seuil || !categorieId) {
      showMessage('Erreur', 'Veuillez remplir tous les champs.', 'error');
      return;
    }
    const categorie = categories.find(c => c.value === categorieId)?.label || '';
    const newId = Math.max(...produits.map(p => p.id), 0) + 1;
    setProduits([...produits, {
      id: newId,
      nom: nom.trim(),
      prix: parseFloat(prix),
      stock: parseInt(stock),
      seuil: parseInt(seuil),
      categorie
    }]);
    clearForm();
    showMessage('Succès', 'Produit ajouté avec succès.', 'info');
  };

  // ProduitController.modifier()
  const handleModifier = () => {
    if (selectedIndex === -1) {
      showMessage('Erreur', 'Veuillez sélectionner un produit.', 'error');
      return;
    }
    if (!nom.trim() || !prix || !stock || !seuil || !categorieId) {
      showMessage('Erreur', 'Veuillez remplir tous les champs.', 'error');
      return;
    }
    const categorie = categories.find(c => c.value === categorieId)?.label || '';
    const updated = [...produits];
    updated[selectedIndex] = {
      ...updated[selectedIndex],
      nom: nom.trim(),
      prix: parseFloat(prix),
      stock: parseInt(stock),
      seuil: parseInt(seuil),
      categorie
    };
    setProduits(updated);
    showMessage('Succès', 'Produit modifié avec succès.', 'info');
  };

  // ProduitController.supprimer()
  const handleSupprimer = () => {
    if (selectedIndex === -1) {
      showMessage('Erreur', 'Veuillez sélectionner un produit.', 'error');
      return;
    }
    setShowConfirm(true);
  };

  const confirmSupprimer = () => {
    setProduits(produits.filter((_, i) => i !== selectedIndex));
    clearForm();
    setShowConfirm(false);
    showMessage('Succès', 'Produit supprimé.', 'info');
  };

  const handleRowSelect = (row: Produit, index: number) => {
    setSelectedIndex(index);
    setNom(row.nom);
    setPrix(row.prix.toString());
    setStock(row.stock.toString());
    setSeuil(row.seuil.toString());
    const cat = categories.find(c => c.label === row.categorie);
    setCategorieId(cat?.value || '');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="🍕 Gestion des Produits" className="w-[1000px]" onClose={onBack}>
        <div className="space-y-6">
          {/* Formulaire en grille */}
          <div className="grid grid-cols-3 gap-6">
            <SwingInput
              label="Nom du produit :"
              value={nom}
              onChange={setNom}
              placeholder="Ex: Pizza Margherita"
            />
            <SwingInput
              label="Prix de vente (€) :"
              value={prix}
              onChange={setPrix}
              type="number"
              placeholder="0.00"
            />
            <SwingComboBox
              label="Catégorie :"
              value={categorieId}
              onChange={setCategorieId}
              options={categories}
            />
            <SwingInput
              label="Stock actuel :"
              value={stock}
              onChange={setStock}
              type="number"
              placeholder="0"
            />
            <SwingInput
              label="Seuil d'alerte :"
              value={seuil}
              onChange={setSeuil}
              type="number"
              placeholder="5"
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
            <SwingButton onClick={clearForm}>
              Effacer
            </SwingButton>
          </div>

          {/* Table des produits */}
          <SwingTable
            columns={[
              { key: 'id', header: 'ID', width: '80px' },
              { key: 'nom', header: 'Nom du produit' },
              { key: 'prix', header: 'Prix (€)', width: '120px' },
              { key: 'stock', header: 'Stock', width: '100px' },
              { key: 'seuil', header: 'Seuil', width: '100px' },
              { key: 'categorie', header: 'Catégorie', width: '160px' }
            ]}
            data={produits.map(p => ({ ...p, prix: p.prix.toFixed(2) }))}
            onRowSelect={(row, index) => handleRowSelect(produits[index], index)}
            selectedIndex={selectedIndex}
            className="h-72"
          />

          {/* Alerte stock */}
          {produits.some(p => p.stock <= p.seuil) && (
            <div className="p-2 bg-warning/20 border border-warning rounded-sm text-sm">
              ⚠️ <strong>Alerte :</strong> Certains produits sont sous le seuil de stock !
            </div>
          )}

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

      <SwingDialog
        title="Confirmation"
        message="Voulez-vous vraiment supprimer ce produit ?"
        type="confirm"
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmSupprimer}
      />
    </div>
  );
};

export default ProduitFrame;
