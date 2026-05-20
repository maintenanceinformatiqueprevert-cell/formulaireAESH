# 📊 Exemple de structure de table Grist

## Structure minimale requise

Votre table Grist doit contenir **au minimum** ces deux colonnes pour que le widget fonctionne :

| Nom de la colonne | Type | Description | Obligatoire |
|-------------------|------|-------------|-------------|
| `statut` | Texte | Stocke "brouillon" ou "complet" | ✅ Oui |
| `lien_unique` | Texte | Stocke l'identifiant UUID du brouillon | ✅ Oui |

## Exemple de table complète

Voici un exemple de table de formulaire avec les colonnes du widget :

| id | nom | email | telephone | statut | lien_unique | date_creation |
|----|-----|-------|-----------|--------|-------------|---------------|
| 1 | Jean Dupont | jean@example.com | 0612345678 | complet | - | 2026-05-15 |
| 2 | Marie Martin | marie@example.com | | **brouillon** | **draft_1716185432_abc123** | 2026-05-20 |
| 3 | Pierre Durand | pierre@example.com | 0698765432 | complet | - | 2026-05-18 |

Dans cet exemple :
- **Ligne 1** : Formulaire complété
- **Ligne 2** : Brouillon sauvegardé (email renseigné mais téléphone manquant)
- **Ligne 3** : Formulaire complété

## Configuration des colonnes dans Grist

### Colonne `statut`

```
Type : Texte (Text)
Valeurs possibles : "brouillon" ou "complet"
Valeur par défaut : (vide ou "brouillon")
```

**Conseil** : Vous pouvez ajouter une mise en forme conditionnelle :
- Fond vert si `statut = "complet"`
- Fond orange si `statut = "brouillon"`

### Colonne `lien_unique`

```
Type : Texte (Text)
Format : draft_[timestamp]_[random]
Exemple : draft_1716185432_k8x2p9q1m
Génération : Automatique via le widget
```

**Conseil** : Cette colonne peut être masquée dans la vue utilisateur.

## Colonnes optionnelles recommandées

Pour améliorer la gestion des brouillons, vous pouvez ajouter :

| Colonne | Type | Utilité |
|---------|------|---------|
| `date_creation` | Date | Savoir quand le brouillon a été créé |
| `date_modification` | DateTime | Dernière modification du brouillon |
| `expire_le` | Date | Date d'expiration du brouillon |
| `createur_email` | Texte | Email de la personne qui a créé le brouillon |

## Exemple de formule Grist

### Calculer si un brouillon est expiré (7 jours)

```python
# Dans une colonne "est_expire" (type : Toggle/Boolean)
if $statut == "brouillon" and $date_creation:
    return (TODAY() - $date_creation).days > 7
else:
    return False
```

### Générer un message de statut

```python
# Dans une colonne "message_statut" (type : Texte)
if $statut == "brouillon":
    if $lien_unique:
        return "🟡 Brouillon - Lien disponible"
    else:
        return "🟡 Brouillon - Pas de lien"
elif $statut == "complet":
    return "✅ Complété"
else:
    return "⚪ Non démarré"
```

## Vues recommandées

### Vue "Tous les brouillons"

Filtre : `statut = "brouillon"`

Colonnes affichées :
- Nom
- Email
- Date création
- Lien unique
- [Bouton pour copier le lien]

### Vue "Formulaires complets"

Filtre : `statut = "complet"`

Colonnes affichées :
- Toutes les colonnes de données
- (Masquer `lien_unique` car non pertinent)

### Vue "Brouillons expirés"

Filtre : `statut = "brouillon" AND date_creation < TODAY() - 7`

Utile pour nettoyer les vieux brouillons.

## Permissions et partage

Si vous partagez votre document Grist :

| Niveau d'accès | Peut créer des brouillons | Peut voir tous les brouillons | Peut modifier tous les brouillons |
|----------------|---------------------------|-------------------------------|-----------------------------------|
| **Viewer** | ❌ Non | ✅ Oui | ❌ Non |
| **Editor** | ✅ Oui | ✅ Oui | ✅ Oui |
| **Owner** | ✅ Oui | ✅ Oui | ✅ Oui |

**Conseil de sécurité** : Si vous voulez que chaque utilisateur ne voie que ses propres brouillons, utilisez les règles d'accès Grist avec un filtre sur `createur_email = user.Email`.

## Migration d'une table existante

Si vous avez déjà une table sans ces colonnes :

1. **Ajouter la colonne `statut`**
   ```
   Clic droit sur une colonne > Insert column right
   Nom : statut
   Type : Text
   ```

2. **Ajouter la colonne `lien_unique`**
   ```
   Clic droit sur une colonne > Insert column right
   Nom : lien_unique
   Type : Text
   ```

3. **Marquer les enregistrements existants comme complets**
   ```
   Sélectionner toutes les lignes
   Dans la colonne statut, entrer : "complet"
   ```

4. **Intégrer le widget** (voir GUIDE_DEMARRAGE_RAPIDE.md)

---

**Note** : Les noms des colonnes `statut` et `lien_unique` doivent être **exactement** ceux-ci pour que le widget fonctionne. Si vous souhaitez utiliser d'autres noms, vous devrez modifier le code JavaScript dans le fichier `grist-draft-widget.html`.
