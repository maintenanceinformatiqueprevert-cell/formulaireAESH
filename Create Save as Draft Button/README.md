# Widget Grist - Bouton "Enregistrer comme brouillon"

Ce projet contient un widget personnalisé pour Grist qui permet d'ajouter un bouton "Enregistrer comme brouillon" générant un lien unique pour reprendre le formulaire plus tard.

## 📁 Fichiers fournis

- **`public/grist-draft-widget.html`** - Le widget HTML standalone prêt à être hébergé
- **`INSTRUCTIONS_GRIST.md`** - Instructions détaillées d'intégration étape par étape
- **`src/app/components/GristDraftWidget.tsx`** - Version React du widget (optionnelle)

## 🚀 Installation rapide

### 1. Préparer votre table Grist
Ajoutez deux colonnes à votre table :
- `statut` (type : Texte)
- `lien_unique` (type : Texte)

### 2. Héberger le widget
Le fichier `public/grist-draft-widget.html` doit être hébergé sur un serveur accessible publiquement.

**Options d'hébergement :**
- GitHub Pages (gratuit)
- Netlify Drop (gratuit)
- Vercel (gratuit)
- Votre propre serveur web

### 3. Ajouter le widget à Grist
1. Dans votre document Grist, cliquez sur "Add Widget"
2. Sélectionnez "Custom Widget"
3. Entrez l'URL de votre fichier hébergé
4. Sélectionnez "Full document access"
5. Choisissez votre table

## 💡 Fonctionnalités

✅ **Enregistrer comme brouillon** - Sauvegarde partielle avec génération d'un lien unique  
✅ **Enregistrer définitivement** - Marque le formulaire comme complet  
✅ **Copie automatique du lien** - Bouton pour copier le lien dans le presse-papier  
✅ **Détection des brouillons** - Charge automatiquement un brouillon via l'URL  

## 📖 Documentation complète

Consultez le fichier **`INSTRUCTIONS_GRIST.md`** pour :
- Instructions détaillées étape par étape
- Configuration du widget
- Guide de dépannage
- Options d'hébergement
- Améliorations possibles

## 🔧 Comment ça marche

1. L'utilisateur remplit partiellement un formulaire
2. Clic sur "💾 Enregistrer comme brouillon"
3. Le widget :
   - Génère un identifiant unique (UUID)
   - Sauvegarde dans la colonne `lien_unique`
   - Met le `statut` à "brouillon"
   - Affiche un lien unique
4. L'utilisateur peut copier et partager ce lien
5. En ouvrant le lien, le brouillon est identifié

## 🎯 Prochaines étapes

Après avoir suivi les instructions d'installation :
1. Testez le bouton "Enregistrer comme brouillon"
2. Vérifiez que le lien est généré
3. Testez le lien dans un nouvel onglet
4. Personnalisez les couleurs si nécessaire

## ❓ Support

Pour toute question ou problème :
- Consultez la section "Dépannage" dans `INSTRUCTIONS_GRIST.md`
- Vérifiez la console développeur (F12) pour les erreurs
- Assurez-vous que les colonnes `statut` et `lien_unique` existent

## 📝 Licence

Ce widget est fourni "tel quel" pour usage personnel et professionnel.
