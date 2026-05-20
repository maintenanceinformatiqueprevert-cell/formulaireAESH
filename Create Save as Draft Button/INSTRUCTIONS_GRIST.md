# 📋 Instructions d'intégration du Widget Brouillon Grist

## Étape 1 : Préparer votre table Grist

Avant d'intégrer le widget, vous devez ajouter deux colonnes à votre table Grist :

1. **Ouvrez votre document Grist**
2. **Ajoutez deux nouvelles colonnes** :
   - `statut` (type : Texte) - Pour stocker "brouillon" ou "complet"
   - `lien_unique` (type : Texte) - Pour stocker l'identifiant unique du brouillon

## Étape 2 : Créer le fichier HTML du widget

Créez un fichier nommé `grist-draft-widget.html` avec le contenu suivant :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Widget Brouillon Grist</title>
    <script src="https://docs.getgrist.com/grist-plugin-api.js"></script>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background: #f5f5f5;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            padding: 24px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .button {
            background: #16b378;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            width: 100%;
            margin-bottom: 12px;
            transition: background 0.2s;
        }
        .button:hover {
            background: #13a06a;
        }
        .button:disabled {
            background: #ccc;
            cursor: not-allowed;
        }
        .button.secondary {
            background: #0F9D58;
        }
        .button.secondary:hover {
            background: #0d8a4d;
        }
        .link-container {
            margin-top: 16px;
            padding: 16px;
            background: #e8f5e9;
            border-radius: 6px;
            border: 1px solid #c8e6c9;
            display: none;
        }
        .link-container.visible {
            display: block;
        }
        .link-text {
            word-break: break-all;
            font-family: monospace;
            font-size: 14px;
            color: #2e7d32;
            margin: 8px 0;
            padding: 8px;
            background: white;
            border-radius: 4px;
        }
        .message {
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 16px;
            display: none;
        }
        .message.visible {
            display: block;
        }
        .message.success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }
        .message.error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }
        .message.info {
            background: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
        }
        h2 {
            margin-top: 0;
            color: #333;
        }
        .copy-btn {
            background: #2196F3;
            margin-top: 8px;
        }
        .copy-btn:hover {
            background: #1976D2;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>📝 Gestion des brouillons</h2>

        <div id="message" class="message"></div>

        <button id="saveDraft" class="button">
            💾 Enregistrer comme brouillon
        </button>

        <button id="saveComplete" class="button secondary">
            ✓ Enregistrer définitivement
        </button>

        <div id="linkContainer" class="link-container">
            <strong>Lien du brouillon généré :</strong>
            <div class="link-text" id="draftLink"></div>
            <button id="copyLink" class="copy-btn button">
                📋 Copier le lien
            </button>
        </div>
    </div>

    <script>
        let currentRecord = null;
        let tableId = null;
        let draftLinkBase = window.location.origin + window.location.pathname;

        // Initialiser la connexion avec Grist
        grist.ready({
            requiredAccess: 'full',
            columns: [
                { name: 'statut', type: 'Text', optional: true },
                { name: 'lien_unique', type: 'Text', optional: true }
            ]
        });

        // Fonction pour générer un UUID simple
        function generateUUID() {
            return 'draft_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }

        // Fonction pour afficher un message
        function showMessage(text, type = 'info') {
            const messageEl = document.getElementById('message');
            messageEl.textContent = text;
            messageEl.className = `message visible ${type}`;
            setTimeout(() => {
                messageEl.className = 'message';
            }, 5000);
        }

        // Fonction pour afficher le lien
        function showDraftLink(uuid) {
            const linkContainer = document.getElementById('linkContainer');
            const linkEl = document.getElementById('draftLink');
            const fullLink = `${draftLinkBase}?draft=${uuid}`;
            linkEl.textContent = fullLink;
            linkContainer.className = 'link-container visible';
        }

        // Écouter les changements de données Grist
        grist.onRecord(function(record, mappings) {
            currentRecord = record;
            console.log('Record reçu:', record);
        });

        // Écouter les options (pour obtenir le tableId)
        grist.onOptions(function(options, settings) {
            tableId = settings.tableId;
            console.log('Table ID:', tableId);
        });

        // Vérifier si on arrive via un lien de brouillon
        const urlParams = new URLSearchParams(window.location.search);
        const draftId = urlParams.get('draft');
        if (draftId) {
            showMessage(`Brouillon chargé : ${draftId}`, 'info');
        }

        // Bouton "Enregistrer comme brouillon"
        document.getElementById('saveDraft').addEventListener('click', async function() {
            try {
                if (!currentRecord) {
                    showMessage('Aucune donnée à enregistrer', 'error');
                    return;
                }

                const uuid = generateUUID();

                // Mettre à jour l'enregistrement avec statut et lien unique
                const updates = {
                    statut: 'brouillon',
                    lien_unique: uuid
                };

                await grist.docApi.applyUserActions([
                    ['UpdateRecord', tableId, currentRecord.id, updates]
                ]);

                showMessage('Brouillon enregistré avec succès !', 'success');
                showDraftLink(uuid);

            } catch (error) {
                console.error('Erreur:', error);
                showMessage('Erreur lors de l\'enregistrement : ' + error.message, 'error');
            }
        });

        // Bouton "Enregistrer définitivement"
        document.getElementById('saveComplete').addEventListener('click', async function() {
            try {
                if (!currentRecord) {
                    showMessage('Aucune donnée à enregistrer', 'error');
                    return;
                }

                const updates = {
                    statut: 'complet'
                };

                await grist.docApi.applyUserActions([
                    ['UpdateRecord', tableId, currentRecord.id, updates]
                ]);

                showMessage('Enregistrement définitif réussi !', 'success');
                document.getElementById('linkContainer').className = 'link-container';

            } catch (error) {
                console.error('Erreur:', error);
                showMessage('Erreur lors de l\'enregistrement : ' + error.message, 'error');
            }
        });

        // Bouton "Copier le lien"
        document.getElementById('copyLink').addEventListener('click', function() {
            const linkText = document.getElementById('draftLink').textContent;
            navigator.clipboard.writeText(linkText).then(function() {
                showMessage('Lien copié dans le presse-papier !', 'success');
            }).catch(function(err) {
                showMessage('Erreur lors de la copie : ' + err, 'error');
            });
        });
    </script>
</body>
</html>
```

## Étape 3 : Héberger le fichier HTML

Vous avez plusieurs options pour héberger ce fichier :

### Option A : GitHub Pages (Gratuit et simple)
1. Créez un repository GitHub
2. Uploadez le fichier `grist-draft-widget.html`
3. Activez GitHub Pages dans les settings
4. Votre widget sera accessible à : `https://votre-username.github.io/votre-repo/grist-draft-widget.html`

### Option B : Services d'hébergement gratuits
- **Netlify Drop** : Glissez-déposez le fichier sur netlify.app/drop
- **Vercel** : Hébergement gratuit avec CLI ou interface web
- **Cloudflare Pages** : Hébergement gratuit

### Option C : Serveur web local (pour tests)
```bash
# Si vous avez Python installé
python3 -m http.server 8000

# Le widget sera accessible à : http://localhost:8000/grist-draft-widget.html
```

## Étape 4 : Ajouter le widget à votre document Grist

1. **Ouvrez votre document Grist**
2. **Ajoutez une nouvelle page** ou utilisez une page existante
3. **Cliquez sur "Add Widget"** (Ajouter un widget)
4. **Sélectionnez "Custom Widget"** (Widget personnalisé)
5. **Configurez le widget** :
   - **URL** : Collez l'URL de votre fichier HTML hébergé
   - **Access Level** : Sélectionnez "Full document access"
   - **Select by** : Choisissez votre table de formulaire
6. **Cliquez sur "Add to page"**

## Étape 5 : Configuration du widget dans Grist

Une fois le widget ajouté :

1. **Mappez les colonnes** :
   - Dans les options du widget, assurez-vous que les colonnes `statut` et `lien_unique` sont bien disponibles
2. **Testez le widget** :
   - Cliquez sur "Enregistrer comme brouillon"
   - Un lien unique devrait apparaître
   - Copiez ce lien et testez-le dans un nouvel onglet

## Utilisation

### Pour créer un brouillon :
1. Remplissez partiellement votre formulaire
2. Cliquez sur "💾 Enregistrer comme brouillon"
3. Un lien unique sera généré
4. Copiez et partagez ce lien pour revenir au formulaire plus tard

### Pour finaliser un formulaire :
1. Complétez toutes les informations
2. Cliquez sur "✓ Enregistrer définitivement"
3. Le statut passera de "brouillon" à "complet"

## Filtrage des brouillons

Pour voir uniquement les brouillons dans Grist :
1. Ajoutez un filtre sur la colonne `statut`
2. Sélectionnez uniquement "brouillon"

## Dépannage

### Le widget ne s'affiche pas
- Vérifiez que l'URL du fichier HTML est accessible publiquement
- Vérifiez que "Full document access" est activé

### Les boutons ne fonctionnent pas
- Ouvrez la console développeur (F12) pour voir les erreurs
- Vérifiez que les colonnes `statut` et `lien_unique` existent bien dans votre table

### Le lien ne charge pas le brouillon
- La récupération automatique des données via le lien nécessiterait une logique supplémentaire côté Grist
- Pour l'instant, le lien identifie le brouillon (vous verrez le message "Brouillon chargé")
- Vous pouvez améliorer cela en ajoutant une logique pour rechercher et afficher l'enregistrement correspondant

## Améliorations possibles

- Ajouter une recherche automatique du brouillon via l'API Grist
- Ajouter une validation des champs avant l'enregistrement
- Personnaliser les couleurs et le style
- Ajouter une date d'expiration aux brouillons

---

**Besoin d'aide ?** Consultez la [documentation officielle Grist](https://support.getgrist.com/widget-custom/) sur les widgets personnalisés.
