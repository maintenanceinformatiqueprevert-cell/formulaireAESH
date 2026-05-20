import React, { useState, useEffect } from 'react';

/**
 * Widget Grist pour la gestion des brouillons
 * Ce composant doit être hébergé et utilisé comme Custom Widget dans Grist
 */
export default function GristDraftWidget() {
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [draftLink, setDraftLink] = useState<string>('');
  const [currentRecord, setCurrentRecord] = useState<any>(null);
  const [tableId, setTableId] = useState<string>('');

  useEffect(() => {
    // Charger l'API Grist
    const script = document.createElement('script');
    script.src = 'https://docs.getgrist.com/grist-plugin-api.js';
    script.async = true;
    script.onload = initializeGrist;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const initializeGrist = () => {
    // @ts-ignore - L'API Grist est chargée dynamiquement
    if (typeof grist === 'undefined') return;

    // @ts-ignore
    grist.ready({
      requiredAccess: 'full',
      columns: [
        { name: 'statut', type: 'Text', optional: true },
        { name: 'lien_unique', type: 'Text', optional: true }
      ]
    });

    // Écouter les changements de données
    // @ts-ignore
    grist.onRecord((record: any) => {
      setCurrentRecord(record);
      console.log('Record reçu:', record);
    });

    // Récupérer le tableId
    // @ts-ignore
    grist.onOptions((options: any, settings: any) => {
      setTableId(settings.tableId);
      console.log('Table ID:', settings.tableId);
    });

    // Vérifier si on arrive via un lien de brouillon
    const urlParams = new URLSearchParams(window.location.search);
    const draftId = urlParams.get('draft');
    if (draftId) {
      showMessage(`Brouillon chargé : ${draftId}`, 'info');
    }
  };

  const generateUUID = () => {
    return 'draft_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  };

  const showMessage = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 5000);
  };

  const saveDraft = async () => {
    try {
      if (!currentRecord) {
        showMessage('Aucune donnée à enregistrer', 'error');
        return;
      }

      const uuid = generateUUID();
      const draftLinkBase = window.location.origin + window.location.pathname;

      // @ts-ignore
      await grist.docApi.applyUserActions([
        ['UpdateRecord', tableId, currentRecord.id, {
          statut: 'brouillon',
          lien_unique: uuid
        }]
      ]);

      const fullLink = `${draftLinkBase}?draft=${uuid}`;
      setDraftLink(fullLink);
      showMessage('Brouillon enregistré avec succès !', 'success');

    } catch (error: any) {
      console.error('Erreur:', error);
      showMessage('Erreur lors de l\'enregistrement : ' + error.message, 'error');
    }
  };

  const saveComplete = async () => {
    try {
      if (!currentRecord) {
        showMessage('Aucune donnée à enregistrer', 'error');
        return;
      }

      // @ts-ignore
      await grist.docApi.applyUserActions([
        ['UpdateRecord', tableId, currentRecord.id, {
          statut: 'complet'
        }]
      ]);

      showMessage('Enregistrement définitif réussi !', 'success');
      setDraftLink('');

    } catch (error: any) {
      console.error('Erreur:', error);
      showMessage('Erreur lors de l\'enregistrement : ' + error.message, 'error');
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(draftLink).then(() => {
      showMessage('Lien copié dans le presse-papier !', 'success');
    }).catch((err) => {
      showMessage('Erreur lors de la copie : ' + err, 'error');
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-5">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">📝 Gestion des brouillons</h2>

        {message && (
          <div className={`p-3 rounded-md mb-4 ${
            message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' :
            message.type === 'error' ? 'bg-red-100 text-red-800 border border-red-300' :
            'bg-blue-100 text-blue-800 border border-blue-300'
          }`}>
            {message.text}
          </div>
        )}

        <button
          onClick={saveDraft}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-md mb-3 transition-colors"
        >
          💾 Enregistrer comme brouillon
        </button>

        <button
          onClick={saveComplete}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-6 rounded-md mb-4 transition-colors"
        >
          ✓ Enregistrer définitivement
        </button>

        {draftLink && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
            <strong className="text-green-800">Lien du brouillon généré :</strong>
            <div className="my-2 p-2 bg-white rounded border border-green-300 font-mono text-sm text-green-700 break-all">
              {draftLink}
            </div>
            <button
              onClick={copyLink}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md mt-2 transition-colors"
            >
              📋 Copier le lien
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
