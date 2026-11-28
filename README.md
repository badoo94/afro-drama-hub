# Afro Drama Hub

Importer le projet public GitHub suivant comme base :
https://github.com/badoo94/drama-box-france.git

Après import, mettre à jour le projet en implémentant l'ensemble des fonctionnalités ci-dessous, en conservant impérativement le thème graphique sombre avec accents néon cyan/turquoise de la console d'administration illustré sur la capture jointe Screenshot_20261127_152501.jpg :

### 1. Console d'Administration Fantôme (`/admin`)
- Cockpit de gestion totalement invisible pour les spectateurs : aucun bouton, lien ou menu dans les pages de l'interface publique ne doit y mener. L'accès s'effectue uniquement en saisissant directement l'URL `/admin`.
- Onglets principaux :
  1. **Import APIShort**
  2. **Ajout Manuel**
  3. **Gestion Tarifs & Plans**
  4. **Parrainage & Récompenses**

### 2. Intégration des 23 Fournisseurs APIShort
- Reproduction fidèle de la grille de pastilles cliquables comme sur la capture Screenshot_20261127_153157.jpg : ShortMax, ReelShort, DramaBox, GoodShort, FlexTV, NetShort, Vigloo, BlinkDrama, VibeShort, StoryReel, DramaRush, DramaWave, FlickReels, StardustTV, DramaBite, StarShort, MicroDrama, Melolo, ShortWave, CubeTV, PineDrama, RaptDrama, JoyReels.
- Le registre complet des routes pour chaque fournisseur est fourni dans le fichier joint `apishort_registry.json` et le guide `apishort_endpoints_guide.md`.
- Pour chaque fournisseur sélectionné : exploration des tendances/populaires, recherche par mot-clé, affichage des fiches séries et bouton "Importer" en un clic.

### 3. Gestion Hybride de la Clé API APIShort & Client Centralisé
- Client HTTP centralisé injectant automatiquement l'en-tête `X-API-Key: {clé}` (ou `?api_key={clé}`) sur chaque requête vers `https://apishort.com`.
- Double mode de configuration :
  - Mode Backend : lu depuis le secret serveur `APISHORT_KEY`.
  - Mode Frontend / Interface : champ de saisie direct dans `/admin` avec bouton "Sauvegarder" et mémorisation locale (localStorage) pour tests immédiats.

### 4. Ajout Manuel (Afro Drama & Séries Indépendantes)
- Formulaire complet garantissant un rendu identique aux séries APIShort :
  - Métadonnées série : Titre, Catégorie/Genre (Afro Drama, Romance, Vengeance, etc.), Synopsis, Affiche/Poster (format vertical 9:16).
  - Mode d'ajout au choix : Mode URL (flux distant `.m3u8` ou direct `.mp4` + URL CDN pour l'affiche) OU Mode Téléversement direct (upload de fichiers vidéo et visuel depuis l'appareil de l'admin).
  - Toggle Découpage par saisons : si activé, gestion des saisons (Saison 1, Saison 2...) avec ajout d'épisodes par saison (numéro, titre, statut Gratuit/VIP, flux ou upload).

### 5. Navigation Hiérarchique Spectateur : Série → Saisons → Épisodes
- Au clic sur un drama, l'utilisateur accède d'abord à un sélecteur de saisons avant de voir la liste des épisodes.
- Repli automatique : pour les séries livrées en bloc unique (sans saisons), l'application affiche directement la liste des épisodes sans étape intermédiaire.

### 6. Monétisation, 4 Formules & 4 Routes Post-Paiement Secrètes
- Grille tarifaire à 4 formules :
  1. Plan Afro Drama — Semaine (7 jours d'accès au catalogue Afro Drama)
  2. Plan Afro Drama — Mois (30 jours)
  3. Plan Général — Semaine (7 jours d'accès au catalogue complet APIShort)
  4. Plan Général — Mois (30 jours)
- Pilotage Admin : activation / désactivation de chaque plan depuis `/admin` (pour choisir quels plans afficher publiquement dans l'onglet des abonnements).
- 4 Routes post-paiement secrètes (callbacks passerelles Stripe/Wave/Mobile Money) :
  - `/succès-afrodrama-semaine`
  - `/succès-afrodrama-mois`
  - `/succès-general-semaine`
  - `/succès-general-mois`
  - Strictement isolées : aucun lien public. À l'atterrissage sur l'URL, le statut VIP du compte spectateur est immédiatement crédité.

### 7. Système de Parrainage Dynamique
- Dans le profil utilisateur : lien unique de parrainage avec bouton de copie en 1 clic et partage natif (WhatsApp, SMS, Telegram).
- Dans `/admin` : configuration des récompenses :
  - Option Pièces : nombre de pièces/coins offertes par invité inscrit.
  - Option Plan VIP : déblocage automatique d'un plan VIP après un palier de parrainages (ex. 5 amis = 1 semaine offerte).

### 8. Base de Données
- Schéma PostgreSQL pour la persistance des utilisateurs, abonnements VIP, soldes de pièces, catalogue de séries importées et manuelles, et suivi des parrainages.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/04fe92a9-6397-4a5e-b575-d419af912a61).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
