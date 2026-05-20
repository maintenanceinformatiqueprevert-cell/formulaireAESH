# 🚀 Guide de démarrage rapide - Widget Brouillon Grist

## Checklist d'installation

### ☐ Étape 1 : Préparer Grist (2 minutes)
1. Ouvrez votre document Grist
2. Ajoutez ces deux colonnes à votre table :
   - [ ] Colonne `statut` (type : Texte)
   - [ ] Colonne `lien_unique` (type : Texte)

### ☐ Étape 2 : Héberger le widget (5 minutes)

**Récupérez le fichier** : `public/grist-draft-widget.html`

**Choisissez une méthode d'hébergement :**

#### Option A : GitHub Pages (Recommandé)
```bash
# 1. Créez un nouveau repository sur GitHub
# 2. Uploadez le fichier grist-draft-widget.html
# 3. Allez dans Settings > Pages
# 4. Activez GitHub Pages (branche : main)
# 5. Notez l'URL : https://votre-username.github.io/repo/grist-draft-widget.html
```

#### Option B : Netlify Drop
1. Allez sur [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Glissez-déposez le fichier `grist-draft-widget.html`
3. Notez l'URL générée automatiquement

#### Option C : Test local (développement uniquement)
```bash
cd public
python3 -m http.server 8000
# Widget accessible à : http://localhost:8000/grist-draft-widget.html
```

**⚠️ Important** : L'URL doit être publique et accessible via HTTPS (sauf pour test local)

### ☐ Étape 3 : Intégrer dans Grist (3 minutes)

1. Dans votre document Grist :
   - [ ] Cliquez sur **"Add Widget"** (en haut à droite)
   - [ ] Sélectionnez **"Custom Widget"**
   
2. Configuration du widget :
   - [ ] **URL** : Collez l'URL de votre fichier hébergé
   - [ ] **Access Level** : Sélectionnez **"Full document access"**
   - [ ] **Select by** : Choisissez votre table de formulaire
   
3. Validation :
   - [ ] Cliquez sur **"Add to page"**
   - [ ] Le widget devrait s'afficher avec deux boutons verts

### ☐ Étape 4 : Premier test (2 minutes)

1. Test basique :
   - [ ] Cliquez sur le bouton **"💾 Enregistrer comme brouillon"**
   - [ ] Un lien unique devrait apparaître en vert
   - [ ] Cliquez sur **"📋 Copier le lien"**
   
2. Test du lien :
   - [ ] Ouvrez le lien dans un nouvel onglet
   - [ ] Vous devriez voir le message "Brouillon chargé : draft_..."

3. Vérification dans Grist :
   - [ ] Regardez votre table
   - [ ] La colonne `statut` devrait contenir "brouillon"
   - [ ] La colonne `lien_unique` devrait contenir un identifiant unique

## ✅ C'est prêt !

Votre widget est maintenant opérationnel. Voici comment l'utiliser :

### Utilisation quotidienne

**Pour sauvegarder un brouillon :**
1. Remplissez partiellement votre formulaire
2. Cliquez sur "💾 Enregistrer comme brouillon"
3. Copiez le lien généré
4. Partagez-le ou sauvegardez-le pour plus tard

**Pour finaliser un formulaire :**
1. Complétez toutes les informations
2. Cliquez sur "✓ Enregistrer définitivement"
3. Le statut passe à "complet"

### Filtrer les brouillons dans Grist

Pour voir uniquement les brouillons :
1. Cliquez sur l'icône de filtre sur la colonne `statut`
2. Cochez uniquement "brouillon"
3. Cliquez sur "Apply"

## 🔧 Dépannage express

| Problème | Solution |
|----------|----------|
| Le widget ne s'affiche pas | Vérifiez que l'URL est accessible et que "Full document access" est activé |
| Les boutons ne répondent pas | Ouvrez la console (F12) et vérifiez les erreurs JavaScript |
| Les colonnes ne se remplissent pas | Vérifiez que `statut` et `lien_unique` existent bien dans votre table |
| CORS error | L'hébergement doit autoriser les iframes (GitHub Pages et Netlify le font) |

## 📚 Documentation complète

Pour plus de détails, consultez :
- **`INSTRUCTIONS_GRIST.md`** - Instructions détaillées
- **`README.md`** - Vue d'ensemble du projet

## 💡 Conseils pro

1. **Bookmark le lien du widget** pour y accéder rapidement
2. **Ajoutez une vue filtrée** "Mes brouillons" dans Grist
3. **Personnalisez les couleurs** en modifiant le CSS du fichier HTML
4. **Ajoutez une date** de création pour tracker l'âge des brouillons

## 🎯 Prochaines améliorations possibles

- [ ] Ajouter une date d'expiration aux brouillons
- [ ] Envoyer le lien par email automatiquement
- [ ] Recherche automatique du brouillon via l'API
- [ ] Notification si un brouillon existe déjà

---

**Temps total d'installation** : ~12 minutes  
**Difficulté** : Débutant / Intermédiaire

Besoin d'aide ? Consultez la section dépannage dans `INSTRUCTIONS_GRIST.md`
