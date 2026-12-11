# SAÉ 105 — Produire un site web

<!-- kit:debut -->
**Kit n° 3** · client « Clé de 15 » · charte « Contrasté énergique »

- **Ton défi** : texte sur image — accroche plein cadre, contraste garanti sur toute la photo (fonds superposés : linear-gradient + url()).
- **Ta maquette** : https://www.figma.com/design/vj496rOM4MbzN3uITabExs
- **Dans ce dépôt** : `CONTENU.md` (les textes des sept pages), `medias/` (les photos), `CREDITS.md` (les crédits à reprendre dans les mentions légales).
<!-- kit:fin -->

## Moi

- **Nom** : Matias COELHO--DANTA
- **Groupe** : Gr A2
- **URL du site** : https://cle-de-15.matiascoelhodanta.fr (domaine en cours d’activation chez Infomaniak) — en attendant : https://cle-de-15.netlify.app
- **URL Figma** : https://www.figma.com/design/vj496rOM4MbzN3uITabExs

## Ce que contient le site

Huit pages en HTML sémantique, textes repris de `CONTENU.md` :

| Page | Fichier |
| --- | --- |
| Accueil (accroche, bourse aux vélos, carrousel des prochains ateliers, étapes) | `index.html` |
| Les ateliers de janvier (filtres, six cartes) | `ateliers.html` |
| Fiche « Réparer une crevaison » (lightbox) | `atelier-crevaison.html` |
| Fiche « Régler ses freins à disque » (lightbox) | `atelier-freins.html` |
| L’association (vidéo sous-titrée, équipe, partenaires) | `association.html` |
| Contact et adhésion (formulaire, coordonnées, plan d’accès) | `contact.html` |
| Mentions légales (éditeur, hébergeur, données, crédits) | `mentions-legales.html` |
| Page introuvable (recherche + liens de retour) | `404.html` |

## Le défi de la charte « Contrasté énergique »

Texte sur image, lisible sur toute la photo : deux fonds superposés, un `linear-gradient()` (voile noir de 15 % en haut à 92 % en bas) au-dessus de la photo en `url()`. Il est appliqué sur l’accroche de l’accueil et sur l’en-tête des deux fiches d’atelier (photo passée dans une variable `--photo`).
Piège d’accessibilité traité : une couleur de fond noire est posée sous la photo, pour que le texte blanc reste lisible si l’image ne se charge pas.

## Les demandes du client

- **Ticket #2 — Bourse aux vélos** : bandeau sous l’accroche de l’accueil et option « Bourse aux vélos » dans le formulaire de contact, dans la maquette et dans le site.
- **Ticket #3 — Lightbox** : sur les deux fiches d’atelier, la grande photo et la galerie s’ouvrent en grand dans un `<dialog>` (`showModal()`), avec précédent / suivant, légende, « Photo 1 sur 3 », flèches du clavier et Échap. L’état ouvert est reporté dans la maquette Figma.

## Le JavaScript (`src/js/`)

- `src/js/carousel.js` : carrousel des prochains ateliers de l’accueil (repris du R112 TP 3).
- `src/js/lightbox.js` : lightbox des fiches d’atelier (reprise du R112 TP 5).

Chaque fichier indique en commentaire l’adresse de la page où on le voit. Le menu, lui, n’utilise pas de JavaScript : c’est un `popover` (R112 TP 2).

## Techniques reprises des TP

- Variables CSS nommées par rôle, reprises de la maquette Figma ; classes BEM (R111 TP 4 et 5).
- Mise en page en flex + gap, sans grille ni media query ; tailles en `rem` pour s’adapter au zoom (vérifié à 320 px).
- États `:hover`, `:focus-visible`, `:active` ; `prefers-reduced-motion` (R111 TP 5).
- Icônes Lucide en fichiers SVG décoratifs (`alt=""`), favicon (R111 TP 1).
- Photos réexportées en WebP, 150 Ko maximum chacune, avec `width`, `height` et `loading="lazy"` (R111 TP 1) ; vidéo en 960 px avec `preload="none"`.

## Mise en ligne

- Hébergement : Netlify, publication unique depuis le dépôt (publication automatique verrouillée).
- Nom de domaine : `matiascoelhodanta.fr`, commandé chez Infomaniak ; la commande était encore « en cours de traitement » le vendredi 11 décembre, ce qui a empêché de le relier à Netlify avant le rendu.

## Vérifications faites

- Site en ligne : les huit pages répondent, la page 404 personnalisée s’affiche sur une adresse inconnue, aucune image cassée, aucune erreur JavaScript.
- Carrousel et lightbox testés en ligne ; menu testé au clavier (Échap, retour du focus).
- Aucun débordement horizontal à 320, 360 et 1 280 px de large.

Le détail de mes choix, difficultés et de l’usage de l’IA est dans `NOTES.md`.
