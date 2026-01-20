import React, { useState } from 'react';
import SwingFrame from '../components/swing/SwingFrame';
import SwingButton from '../components/swing/SwingButton';
import SwingTable from '../components/swing/SwingTable';
import SwingInput from '../components/swing/SwingInput';

interface StatistiqueFrameProps {
  onBack: () => void;
}

/**
 * StatistiqueFrame - Affichage des statistiques
 * Simule une JFrame Java Swing pour les rapports
 * Appelle StatistiqueController
 */
const StatistiqueFrame: React.FC<StatistiqueFrameProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'ca' | 'seuil' | null>(null);
  const [dateDebut, setDateDebut] = useState('2024-01-01');
  const [dateFin, setDateFin] = useState('2024-01-31');

  // Données de démonstration pour le chiffre d'affaires
  const chiffreAffaires = [
    { date: '2024-01-15', nbCommandes: 12, total: 245.50 },
    { date: '2024-01-16', nbCommandes: 8, total: 178.90 },
    { date: '2024-01-17', nbCommandes: 15, total: 312.00 },
    { date: '2024-01-18', nbCommandes: 10, total: 198.75 },
    { date: '2024-01-19', nbCommandes: 18, total: 425.30 },
  ];

  const totalCA = chiffreAffaires.reduce((sum, row) => sum + row.total, 0);
  const totalCommandes = chiffreAffaires.reduce((sum, row) => sum + row.nbCommandes, 0);

  // Produits sous seuil
  const produitsSousSeuil = [
    { id: 3, nom: 'Tiramisu', stock: 2, seuil: 5, categorie: 'Desserts' },
    { id: 7, nom: 'Jus d\'orange', stock: 4, seuil: 10, categorie: 'Boissons' },
    { id: 12, nom: 'Crème brûlée', stock: 1, seuil: 3, categorie: 'Desserts' },
  ];

  // StatistiqueController.getChiffreAffaires()
  const handleChiffreAffaires = () => {
    setActiveTab('ca');
  };

  // StatistiqueController.getProduitsSousSeuil()
  const handleProduitsSousSeuil = () => {
    setActiveTab('seuil');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-8">
      <SwingFrame title="📊 Statistiques" className="w-[1100px]" onClose={onBack}>
        <div className="space-y-6">
          {/* Boutons de sélection */}
          <div className="flex gap-6">
            <SwingButton
              variant={activeTab === 'ca' ? 'primary' : 'default'}
              onClick={handleChiffreAffaires}
              className="px-8"
            >
              💰 Chiffre d'affaires par date
            </SwingButton>
            <SwingButton
              variant={activeTab === 'seuil' ? 'primary' : 'default'}
              onClick={handleProduitsSousSeuil}
              className="px-8"
            >
              ⚠️ Produits sous seuil
            </SwingButton>
          </div>

          {/* Contenu dynamique */}
          {activeTab === 'ca' && (
            <div className="space-y-6">
              {/* Filtres de date */}
              <div className="flex gap-6 items-end p-4 bg-muted/50 rounded-sm">
                <SwingInput
                  label="Date début :"
                  value={dateDebut}
                  onChange={setDateDebut}
                  type="text"
                  placeholder="AAAA-MM-JJ"
                  className="w-48"
                />
                <SwingInput
                  label="Date fin :"
                  value={dateFin}
                  onChange={setDateFin}
                  type="text"
                  placeholder="AAAA-MM-JJ"
                  className="w-48"
                />
                <SwingButton variant="primary">
                  🔍 Rechercher
                </SwingButton>
              </div>

              {/* Tableau CA */}
              <SwingTable
                columns={[
                  { key: 'date', header: 'Date', width: '180px' },
                  { key: 'nbCommandes', header: 'Nombre de Commandes', width: '200px' },
                  { key: 'total', header: 'Total (€)' }
                ]}
                data={chiffreAffaires.map(row => ({
                  ...row,
                  total: row.total.toFixed(2) + ' €'
                }))}
                className="h-64"
              />

              {/* Résumé */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-primary/10 rounded-sm border border-primary/30">
                  <p className="text-sm text-muted-foreground">Total Commandes</p>
                  <p className="text-2xl font-bold text-primary">{totalCommandes}</p>
                </div>
                <div className="p-3 bg-success/10 rounded-sm border border-success/30">
                  <p className="text-sm text-muted-foreground">Chiffre d'Affaires</p>
                  <p className="text-2xl font-bold text-[hsl(var(--success))]">{totalCA.toFixed(2)} €</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'seuil' && (
            <div className="space-y-6">
              {/* Alerte */}
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-sm">
                <p className="font-semibold text-destructive text-lg">
                  ⚠️ {produitsSousSeuil.length} produit(s) nécessite(nt) un réapprovisionnement urgent
                </p>
              </div>

              {/* Tableau produits sous seuil */}
              <SwingTable
                columns={[
                  { key: 'id', header: 'ID', width: '100px' },
                  { key: 'nom', header: 'Nom du Produit' },
                  { key: 'stock', header: 'Stock actuel', width: '150px' },
                  { key: 'seuil', header: 'Seuil alerte', width: '150px' },
                  { key: 'categorie', header: 'Catégorie', width: '180px' }
                ]}
                data={produitsSousSeuil}
                className="h-64"
              />
            </div>
          )}

          {activeTab === null && (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              <p>Sélectionnez un type de statistique à afficher</p>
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
    </div>
  );
};

export default StatistiqueFrame;
