# 🎨 Guide de personnalisation du widget

Ce guide vous montre comment personnaliser le widget selon vos besoins.

## Modifier les textes

Pour changer les textes affichés, ouvrez `public/grist-draft-widget.html` et modifiez :

### Titre principal
```html
<!-- Ligne ~110 -->
<h2>📝 Gestion des brouillons</h2>

<!-- Remplacer par : -->
<h2>💾 Mes brouillons de formulaire</h2>
```

### Texte des boutons
```html
<!-- Ligne ~116 -->
<button id="saveDraft" class="button">
    💾 Enregistrer comme brouillon
</button>

<!-- Remplacer par : -->
<button id="saveDraft" class="button">
    💾 Sauvegarder pour plus tard
</button>
```

```html
<!-- Ligne ~120 -->
<button id="saveComplete" class="button secondary">
    ✓ Enregistrer définitivement
</button>

<!-- Remplacer par : -->
<button id="saveComplete" class="button secondary">
    ✓ Soumettre le formulaire
</button>
```

### Messages de confirmation
```javascript
// Ligne ~185
showMessage('Brouillon enregistré avec succès !', 'success');

// Remplacer par :
showMessage('Votre formulaire a été sauvegardé !', 'success');
```

## Modifier les couleurs

### Couleurs des boutons

```css
/* Ligne ~22 - Bouton principal (Enregistrer comme brouillon) */
.button {
    background: #16b378;  /* Vert par défaut */
}
.button:hover {
    background: #13a06a;  /* Vert foncé au survol */
}

/* Remplacer par une couleur bleue : */
.button {
    background: #2563eb;  /* Bleu */
}
.button:hover {
    background: #1d4ed8;  /* Bleu foncé */
}
```

```css
/* Ligne ~37 - Bouton secondaire (Enregistrer définitivement) */
.button.secondary {
    background: #0F9D58;
}

/* Remplacer par : */
.button.secondary {
    background: #059669;  /* Vert émeraude */
}
```

### Couleur du fond du lien généré

```css
/* Ligne ~44 */
.link-container {
    background: #e8f5e9;  /* Vert clair */
    border: 1px solid #c8e6c9;
}

/* Remplacer par un bleu clair : */
.link-container {
    background: #dbeafe;  /* Bleu clair */
    border: 1px solid #93c5fd;
}
```

### Palette de couleurs personnalisée complète

```css
/* Thème Bleu professionnel */
:root {
    --primary: #1e40af;
    --primary-hover: #1e3a8a;
    --secondary: #0891b2;
    --secondary-hover: #0e7490;
    --success: #059669;
    --error: #dc2626;
    --info: #0284c7;
}

.button {
    background: var(--primary);
}
.button:hover {
    background: var(--primary-hover);
}
```

## Modifier la taille et l'apparence

### Largeur du widget

```css
/* Ligne ~13 */
.container {
    max-width: 600px;  /* Largeur par défaut */
}

/* Widget plus large : */
.container {
    max-width: 800px;
}

/* Widget pleine largeur : */
.container {
    max-width: 100%;
    width: 100%;
}
```

### Taille des boutons

```css
/* Ligne ~22 */
.button {
    padding: 12px 24px;  /* Hauteur/Largeur par défaut */
    font-size: 16px;
}

/* Boutons plus grands : */
.button {
    padding: 16px 32px;
    font-size: 18px;
}

/* Boutons compacts : */
.button {
    padding: 8px 16px;
    font-size: 14px;
}
```

### Arrondi des coins

```css
/* Ligne ~24 */
.button {
    border-radius: 6px;  /* Arrondi par défaut */
}

/* Coins carrés : */
.button {
    border-radius: 0px;
}

/* Coins très arrondis (pilule) : */
.button {
    border-radius: 24px;
}
```

## Ajouter un logo ou une icône

### Logo dans l'en-tête

```html
<!-- Ligne ~110 - Avant le titre -->
<div class="container">
    <img src="https://votre-site.com/logo.png" alt="Logo" style="width: 150px; margin-bottom: 16px;">
    <h2>📝 Gestion des brouillons</h2>
```

### Icônes personnalisées

Remplacez les emojis par des icônes SVG ou Font Awesome :

```html
<!-- Installation de Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- Bouton avec icône Font Awesome -->
<button id="saveDraft" class="button">
    <i class="fas fa-save"></i> Enregistrer comme brouillon
</button>
```

## Personnaliser le format du lien unique

```javascript
// Ligne ~141
function generateUUID() {
    return 'draft_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Format court (sans timestamp) :
function generateUUID() {
    return 'D' + Math.random().toString(36).substr(2, 8).toUpperCase();
}
// Résultat : D4K8X2P9

// Format avec date lisible :
function generateUUID() {
    const date = new Date().toISOString().split('T')[0];
    const random = Math.random().toString(36).substr(2, 6);
    return `draft_${date}_${random}`;
}
// Résultat : draft_2026-05-20_k8x2p9
```

## Ajouter un champ de notes

Ajoutez un champ texte pour que l'utilisateur puisse ajouter une note au brouillon :

```html
<!-- Ligne ~122 - Après le bouton "Enregistrer définitivement" -->
<textarea 
    id="notesBrouillon" 
    placeholder="Notes optionnelles sur ce brouillon..."
    class="notes-field"
    rows="3"
></textarea>
```

```css
/* Ajouter le style pour le champ de notes */
.notes-field {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-family: inherit;
    margin-bottom: 12px;
    resize: vertical;
}
```

```javascript
// Modifier la fonction saveDraft pour inclure les notes
// Ligne ~178
const notes = document.getElementById('notesBrouillon').value;

const updates = {
    statut: 'brouillon',
    lien_unique: uuid,
    notes: notes  // Ajouter cette ligne
};
```

**⚠️ Note** : Vous devrez aussi ajouter une colonne `notes` (type: Texte) dans votre table Grist.

## Ajouter une date d'expiration

```html
<!-- Ajouter un sélecteur de date -->
<label for="expireDate">Expire le :</label>
<input type="date" id="expireDate" class="date-field">
```

```javascript
// Dans la fonction saveDraft
const expireDate = document.getElementById('expireDate').value;

const updates = {
    statut: 'brouillon',
    lien_unique: uuid,
    expire_le: expireDate
};
```

## Thèmes prédéfinis

### Thème Sombre

```css
body {
    background: #1f2937;
}
.container {
    background: #374151;
    color: #f9fafb;
}
.button {
    background: #10b981;
}
h2 {
    color: #f9fafb;
}
```

### Thème Minimal

```css
.container {
    box-shadow: none;
    border: 1px solid #e5e7eb;
}
.button {
    background: #111827;
    border-radius: 2px;
}
```

### Thème Coloré

```css
.container {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}
.button {
    background: white;
    color: #667eea;
}
h2 {
    color: white;
}
```

## Modifier le comportement

### Auto-copie du lien

Copier automatiquement le lien sans cliquer sur le bouton :

```javascript
// Ligne ~188 - Après showDraftLink(uuid)
navigator.clipboard.writeText(`${draftLinkBase}?draft=${uuid}`);
showMessage('Lien copié automatiquement !', 'success');
```

### Confirmation avant sauvegarde définitive

```javascript
// Ligne ~194 - Début de saveComplete
if (!confirm('Êtes-vous sûr de vouloir finaliser ce formulaire ?')) {
    return;
}
```

### Durée d'affichage des messages

```javascript
// Ligne ~153
setTimeout(() => {
    messageEl.className = 'message';
}, 5000);  // 5 secondes par défaut

// Modifier pour 3 secondes :
}, 3000);
```

## Ajouter des animations

```css
/* Animation d'apparition du lien */
@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.link-container.visible {
    display: block;
    animation: slideDown 0.3s ease;
}

/* Animation des boutons */
.button {
    transition: all 0.3s ease;
}

.button:active {
    transform: scale(0.98);
}
```

## Adapter pour mobile

```css
/* Responsive design */
@media (max-width: 640px) {
    .container {
        padding: 16px;
        margin: 10px;
    }
    
    .button {
        font-size: 14px;
        padding: 10px 20px;
    }
    
    h2 {
        font-size: 20px;
    }
}
```

## Support multi-langues

```javascript
// Définir les traductions
const translations = {
    fr: {
        title: '📝 Gestion des brouillons',
        saveDraft: '💾 Enregistrer comme brouillon',
        saveComplete: '✓ Enregistrer définitivement',
        successMsg: 'Brouillon enregistré avec succès !'
    },
    en: {
        title: '📝 Draft Management',
        saveDraft: '💾 Save as Draft',
        saveComplete: '✓ Save Permanently',
        successMsg: 'Draft saved successfully!'
    }
};

// Détecter la langue
const lang = navigator.language.startsWith('fr') ? 'fr' : 'en';
const t = translations[lang];

// Appliquer les traductions
document.querySelector('h2').textContent = t.title;
document.getElementById('saveDraft').textContent = t.saveDraft;
```

---

**💡 Conseil** : Après chaque modification, testez le widget dans Grist pour vous assurer qu'il fonctionne correctement.

**🔄 Mise à jour du widget** : Si vous hébergez sur GitHub Pages ou Netlify, il suffit de remplacer le fichier pour que les changements soient appliqués. Grist rechargera automatiquement le widget.
