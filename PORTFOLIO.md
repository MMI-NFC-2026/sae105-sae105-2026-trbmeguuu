# BUT MMI — Portefeuille de compétences

**Mémo bilan — SAÉ 105 : Produire un site web**

Matias COELHO--DANTA · Gr A2 · 11/12/2026

---

## Table des matières

- [SAÉ 105 : Produire un site web (« Clé de 15 »)](#saé-105--produire-un-site-web--clé-de-15-)
  - [Ressources à disposition](#ressources-à-disposition)
  - [1. Auto-évaluation globale de la réussite de la SAÉ](#1-auto-évaluation-globale-de-la-réussite-de-la-saé)
  - [2. Évaluation des travaux par apprentissage critique (AC)](#2-évaluation-des-travaux-par-apprentissage-critique-ac)
  - [3. Positionnement sur les quatre apprentissages critiques](#3-positionnement-sur-les-quatre-apprentissages-critiques)
  - [4. Trace : le moment le plus significatif de la semaine](#4-trace--le-moment-le-plus-significatif-de-la-semaine)
  - [5. Bilan synthétique](#5-bilan-synthétique)

---

## SAÉ 105 : Produire un site web (« Clé de 15 »)

### Ressources à disposition

- Intégration web (R111) : TP 1 à 5, sur le HTML sémantique, le CSS en variables, le BEM, le flex et le poids des images
- Développement web (R112) : TP 1 à 5, sur le menu en `popover`, le carrousel (TP 3) et la lightbox en `<dialog>` (TP 5)
- Ergonomie et accessibilité
- Production graphique : maquette Figma, avec ses variables, ses styles et ses composants
- Hébergement : Netlify et nom de domaine chez Infomaniak
- Outils : VS Code, Git / GitHub Desktop, GitHub (tickets), Live Server, Figma
- Le kit du client : `CONTENU.md`, `medias/`, `CREDITS.md`, maquette Figma (kit n° 3, charte « Contrasté énergique »)

### 1. Auto-évaluation globale de la réussite de la SAÉ

La SAÉ 105 est réussie dans l'ensemble, avec deux limites sur la mise en ligne. Le site de l'association fictive Clé de 15 compte huit pages : sept pages de contenu et une page 404. Il reprend la maquette Figma et relève le défi de la charte (texte sur image lisible sur toute la photo). Il traite les deux demandes du client : la bourse aux vélos (ticket #2) et la lightbox (ticket #3). Il est publié sur Netlify : https://cle-de-15.netlify.app.

Les limites, vues de l'extérieur, sont les suivantes :

- **Le nom de domaine n'est pas relié.** La commande `matiascoelhodanta.fr` était encore « en cours de traitement » chez Infomaniak le jour du rendu.
- **Le ticket #3 n'était pas fermé à 16 h 30.** Le dernier commit envoyé avant le rendu ne contenait pas `closes #3`.
- **Le validateur W3C n'a pas été passé avant le rendu.** C'était pourtant noté « à faire » dans `NOTES.md`.
- **Une grande partie du code a été produite avec une IA (Claude).** Je l'ai guidée en lui demandant de reprendre les techniques vues en TP plutôt que du code jamais vu. Ce choix est expliqué dans la section « L'IA » de `NOTES.md`.

### 2. Évaluation des travaux par apprentissage critique (AC)

#### AC14.01 | Exploiter de manière autonome un environnement de développement efficace et productif

**Travail correspondant :** le dépôt GitHub Classroom est cloné et travaillé dans VS Code. Les commits partent de GitHub Desktop, le site est vérifié en local avec Live Server, et les demandes du client arrivent en tickets GitHub. La maquette Figma sert de référence pendant toute la semaine.

**Note auto-évaluée : 3 / 5**

**Pourquoi est-ce réussi ?**
- **Historique régulier :** 12 commits du mercredi au vendredi, un ou plusieurs par demi-journée.
- **Dépôt organisé selon les consignes de l'agence :**
  - le JavaScript est dans `src/js/` ;
  - les images optimisées sont dans `images/`, à part des originaux du kit (`medias/`) ;
  - les anciens fichiers inutiles (`js/`, les `.jpg`) ont été supprimés avant le rendu.
- **Journal de bord tenu :** `NOTES.md` est rempli section par section, avec les choix, les difficultés et l'usage de l'IA.

**Mais :**
- **Les messages de commit ne disent pas ce qui change** (« suite », « suiitee », « cle de 15 final 2 »). On ne peut pas retrouver une étape en lisant l'historique.
- **Le ticket #3 n'a pas été fermé à temps** : `closes #3` manquait dans le commit du rendu.
- **L'autonomie est partielle** : une bonne partie du travail a été faite avec l'IA.

**Preuves :** l'historique des commits du dépôt ; `NOTES.md` ; le dossier `src/js/`.

---

#### AC14.02 | Produire des pages web statiques et fluides utilisant un balisage sémantique efficace

**Travail correspondant :** les huit pages HTML (`index.html`, `ateliers.html`, les deux fiches d'atelier, `association.html`, `contact.html`, `mentions-legales.html`, `404.html`) et la feuille de style unique `css/style.css`.

**Note auto-évaluée : 4 / 5**

**Pourquoi est-ce réussi ?**
- **Balisage sémantique :**
  - structure de page : `header`, `nav`, `main`, `footer` ;
  - contenus : `article` pour les cartes, `ol` pour les étapes, `dl` pour les infos pratiques, `time` pour les dates ;
  - médias et citations : `figure` / `figcaption` ;
  - navigation : `aria-current="page"` sur le lien de la page en cours.
- **Système CSS repris de la maquette :**
  - les variables sont nommées par rôle, comme dans Figma (`css/style.css`, lignes 24 à 46) ;
  - les classes suivent le BEM (`.carte__titre`, `.bouton--secondaire`).
- **Pages fluides :**
  - la mise en page utilise flex et `gap`, sans grille ni media query ;
  - les tailles sont en `rem`. Le site a été vérifié à 320, 360 et 1 280 px sans débordement, et il tient un zoom à 400 %.
- **Défi de la charte relevé :**
  - deux fonds sont superposés, un `linear-gradient()` au-dessus de la photo en `url()` (`css/style.css`, lignes 639 à 642) ;
  - le piège d'accessibilité est traité : une couleur de fond noire est posée sous la photo, pour que le texte blanc reste lisible si l'image ne charge pas (ligne 639).
- **Poids maîtrisé :**
  - les photos sont réexportées en WebP, à 150 Ko au plus ;
  - les images ont `width`, `height` et `loading="lazy"` ;
  - la vidéo a `preload="none"` et des sous-titres `<track>` (`association.html`, ligne 56).

**Mais :**
- **La validité HTML et CSS n'est pas prouvée**, puisque le validateur W3C n'a pas été passé.
- **Le formulaire de contact n'est relié à aucun service d'envoi** : il n'a pas d'`action`, donc rien n'est envoyé une fois en ligne.

---

#### AC14.03 | Générer des pages web ou vues à partir de données structurées incluant des interactions simples

**Travail correspondant :**
- le carrousel des prochains ateliers de l'accueil (`src/js/carousel.js`) ;
- la lightbox des fiches d'atelier, demandée par le client dans le ticket #3 (`src/js/lightbox.js`) ;
- le menu en `popover`.

**Note auto-évaluée : 4 / 5**

**Pourquoi est-ce réussi ?**
- **Carrousel, repris du R112 TP 3 :**
  - `scrollBy()` avance d'une carte, dont la largeur est recalculée à chaque clic (`carousel.js`, ligne 17), ce qui fonctionne aussi après un zoom ;
  - le défilement n'est plus animé si l'utilisateur a demandé moins d'animations (`prefers-reduced-motion`) ;
  - « Atelier 1 sur 3 » est annoncé aux lecteurs d'écran.
- **Lightbox, reprise du R112 TP 5 :**
  - un `<dialog>` s'ouvre avec `showModal()` (`lightbox.js`, ligne 43) ;
  - un seul écouteur de clic sur la page, avec `closest()` (ligne 39) ;
  - les photos viennent des attributs `data-lightbox` du HTML (`atelier-crevaison.html`, lignes 60, 99 et 100) ;
  - on navigue avec précédent / suivant et avec les flèches du clavier (ligne 59). Échap ferme la lightbox et le focus revient à la photo cliquée.
- **Fonctionne sans JavaScript :** les photos restent des liens vers l'image en grand, et le carrousel reste une liste qu'on fait défiler.
- **Menu sans JavaScript :** grâce au `popover` (`index.html`, lignes 21 à 29), il s'ouvre, se ferme avec Échap et rend le focus, sans une ligne de script.

**Mais :**
- **Les données sont écrites à la main dans le HTML** : les cartes ne sont pas générées depuis un fichier de données (JSON ou autre).

---

#### AC14.04 | Mettre en ligne une application web en utilisant une solution d'hébergement standard

**Travail correspondant :** publication sur Netlify et commande d'un nom de domaine chez Infomaniak.

**Note auto-évaluée : 3 / 5**

**Pourquoi est-ce réussi ?**
- **Le site est en ligne** sur https://cle-de-15.netlify.app.
- **Crédits Netlify économisés :** la publication automatique est verrouillée, donc chaque commit ne republie pas le site, comme le demandait la consigne.
- **Vérifié en ligne :**
  - les huit pages répondent ;
  - une adresse inconnue affiche la page 404 personnalisée ;
  - aucune image n'est cassée et la console n'affiche aucune erreur ;
  - le carrousel et la lightbox fonctionnent.
- **Mentions légales complètes :** l'hébergeur (Netlify) et tous les crédits (Unsplash, Pexels, Lucide, polices) y figurent.

**Mais :**
- **Le site n'est pas « sous mon propre nom de domaine ».** Le domaine aurait dû être prêt avant la semaine. Commandé trop tard, il n'était pas encore actif le jour du rendu.
- **La recherche de la page 404 ne peut pas encore marcher** : elle passe par DuckDuckGo, limité au domaine, qui n'existe pas encore et n'est donc pas indexé.

**Preuves :** `README.md` (champ « URL du site ») ; la page « Mentions légales », section Hébergement.

### 3. Positionnement sur les quatre apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
| --- | --- | --- |
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Historique des commits ; dépôt rangé (`src/js/`, `images/`) ; `NOTES.md` |
| AC14.02 · Produire des pages web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | `css/style.css` l. 24-46 (variables) et l. 639-642 (défi) ; `association.html` l. 56 (`<track>`) |
| AC14.03 · Générer des pages web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | `src/js/lightbox.js` l. 39-43 (`closest()`, `showModal()`) ; `src/js/carousel.js` l. 17-28 (`scrollBy()`) |
| AC14.04 · Mettre en ligne une application web en utilisant une solution d'hébergement standard | Fait avec aide | https://cle-de-15.netlify.app ; `README.md` ; capture de la commande Infomaniak « en cours de traitement » |

### 4. Trace : le moment le plus significatif de la semaine

**Situer.** Le vendredi matin, la seconde demande du client (ticket #3) arrive : une lightbox pour agrandir les photos des pages `atelier-crevaison.html` et `atelier-freins.html`.

**Argumenter.** Plutôt que de prendre une bibliothèque toute faite, j'ai repris la lightbox du R112 TP 5 (`<dialog>` + `showModal()`), parce que le navigateur gère déjà Échap, le fond assombri et le retour du focus. La difficulté venait du défi de la charte : la grande photo de la fiche est un fond CSS, donc on ne peut pas cliquer dessus. Je l'ai contournée avec un lien « Agrandir la photo » dont la zone cliquable couvre tout l'en-tête. Chaque photo est un vrai lien vers l'image : sans JavaScript, elle s'ouvre quand même. J'ai reporté l'état ouvert dans la maquette Figma pour que le site et la maquette restent identiques. Si c'était à refaire, je fermerais le ticket dans le commit même qui livre la lightbox (`closes #3`) au lieu d'attendre la fin de journée.

**Composante essentielle illustrée :** le respect des standards et de l'accessibilité. Une interaction ajoutée doit rester utilisable au clavier, avec un lecteur d'écran et sans JavaScript. Reprendre ici le terme exact de la grille d'évaluation.

### 5. Bilan synthétique

Ce portefeuille montre une démarche complète de production web, de la maquette à la mise en ligne. À travers la SAÉ 105, je prouve ma capacité à :

- **traduire une maquette Figma en code** : système de variables, composants et classes BEM ;
- **relever un défi CSS en pensant à son piège d'accessibilité** : le texte sur image reste lisible même sans photo ;
- **répondre aux demandes d'un client** dans la maquette et dans le site, en reprenant les techniques vues en TP ;
- **mettre un site en ligne et le vérifier** page par page.

Les axes de progrès sont clairs :

- préparer l'hébergement et le domaine **avant** la semaine ;
- écrire des messages de commit qui décrivent le changement ;
- passer le validateur W3C à chaque jalon ;
- gagner en autonomie par rapport à l'IA, pour pouvoir expliquer seul chaque ligne du code rendu.
