# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- La maquette Figma sert de référence : couleurs, polices, tailles et espacements ont été relevés dans ses variables (noir `#0d0d0d`, rouge `#d0182a`, jaune `#ffe600`, fond `#f1f1ee` ; Barlow et Barlow Condensed ; échelle 14 / 16 / 20 / 28 / 40 / 56 px ; espaces de 4 à 32 px ; aucun arrondi).
- Difficulté : la lecture de la maquette depuis Claude échouait, car le connecteur Figma était relié au compte d’une autre personne. Il a fallu le reconnecter avec mon propre compte.
- Ajouté depuis dans Figma : la page 404, les boutons du carrousel, les cartes partenaires, le plan d’accès, et les cartes d’ateliers / le pied de page en composants réutilisés.
- Jeudi : la demande du client (ticket #2, bourse aux vélos) est reportée dans la maquette : bandeau jaune sous l’accroche de l’accueil, et « Bourse aux vélos » dans les objets du champ du formulaire de contact. (Bloqué un moment : le connecteur Figma était de nouveau relié à un autre compte.)
- Vendredi : l’état ouvert de la lightbox (ticket #3) est ajouté dans la maquette, à côté de la fiche « atelier-crevaison ».

## Le HTML

- Sept pages en HTML sémantique : `header`, `nav`, `main`, `footer`, `article` pour les cartes, `ol` pour les étapes, `dl` pour les infos pratiques, `time` pour les dates, `figure` / `figcaption` pour les photos, la vidéo et les citations.
- Les textes sont repris exactement de `CONTENU.md`. Les espaces insécables sont écrites `&nbsp;` pour ne pas disparaître (avant `:` `;` `?` et à l’intérieur des guillemets « »).
- Premier jet (mercredi matin) : pas de `class`, pas d’`id`, pas de `blockquote`. Conséquences : les champs de formulaire sont placés à l’intérieur de leur `<label>` (le lien entre l’étiquette et le champ se fait sans `id`) ; les citations sont faites avec `figure` + `p` + `figcaption`.
- Mercredi soir, pour reprendre ce qu’on a fait en TP : classes BEM sur les composants communs (`header`, `bouton`, `carte`, `etiquette`, `temoignage`, `footer`, `fil-ariane`), menu en `popover` avec `id="menu"` (R112 TP 2), icônes en fichiers SVG avec `alt=""` (R111 TP 1), favicon, préchargement des polices, `muted` sur la vidéo (R111 TP 2), plan d’accès en image avec un lien OpenStreetMap (R111 TP 3), page `404.html` avec un formulaire de recherche.
- Fait : hébergeur (Netlify) dans les mentions légales ; plan d’accès (exporté depuis Figma, l’adresse étant fictive).
- Jeudi : la demande du client (ticket #2) ajoute une `section` « Bourse aux vélos » juste sous l’accroche (date dans `<time>`, bouton vers le formulaire) et une `<option>` « Bourse aux vélos » dans le champ Objet.
- Jeudi : classes BEM sur les pages intérieures (`filtres`, `champ`, `case`, `fiche__entete`, `infos`, `liste-coches`, `galerie`, `equipe`, `partenaires`, `coordonnees`). Sur les fiches, la photo passe en fond de l’en-tête (défi) ; sa légende reste sous l’en-tête.
- À faire : passer les huit pages au validateur W3C (HTML) et la feuille au validateur CSS.

## Le CSS

- Le système est posé en variables en haut de `css/style.css`, nommées par rôle comme dans Figma (`--texte`, `--accent`, `--taille-affiche`, `--espace-xl`…). La base vient du TP 4 / TP 5 (BBrands), adaptée à la charte.
- Le site s’adapte au zoom : tailles de texte et espacements en `rem`, `line-height` sans unité, médias limités à `max-width: 100%`, `min-height` au lieu de hauteurs fixes, points de rupture en `em`. Seule la gouttière (20 px) reste en px. Vérifié à une largeur de 320 px (zoom à 400 % sur un écran de 1280 px) : rien ne déborde, les cartes s’empilent et le menu repasse en burger.
- Premier jet sans classes (ciblage par position, `:has()`, `:nth-child()`) : trop fragile. Remplacé mercredi soir par **une classe par composant, en BEM** (R111 TP 4 et 5) : `.header__menu`, `.carte__titre`, `.bouton--secondaire`…
- Mise en page en **flex + gap** (R111 TP 5) : la grille CSS et les media queries ont été retirées, car c’est le programme du S2 (R212). Les cartes ont une largeur minimale (`flex: 1 1 17.5rem`) : elles se mettent côte à côte sur grand écran et passent les unes sous les autres sur mobile ou en zoomant, sans media query.
- États `:hover`, `:focus-visible` et `:active` sur les liens et les boutons ; deux durées `--duree` et `--duree-mouvement`, et `prefers-reduced-motion` qui met la seconde à 0 (R111 TP 5).
- Marge latérale unique : `max(20px, (100% - 1120px) / 2)`, qui donne 20 px sur mobile et centre le contenu sur grand écran.
- Les icônes (Lucide) sont des fichiers SVG dans `icons/`, une couleur par fichier (`fleche-blanc.svg`, `fleche-noir.svg`…), comme au R111 TP 1. Elles sont décoratives : `alt=""`.

## Le défi de ma charte

- Charte « Contrasté énergique » : texte sur image, accroche plein cadre, lisible sur toute la photo.
- Réalisé sur l’accueil, puis jeudi sur les deux fiches d’atelier (le titre sur la photo, comme dans la maquette), avec deux fonds superposés : un `linear-gradient()` au-dessus de la photo (`url()`). Le voile reprend les trois valeurs de la maquette : noir à 15 % en haut, 55 % au milieu, 92 % en bas.
- Le voile fonce là où se trouve le texte : au moins 55 % de noir derrière le titre (contraste d’environ 4,7:1 même sur un pixel blanc de la photo), 92 % derrière le chapô et le bouton.
- Le piège d’accessibilité : si la photo ne se charge pas, le texte blanc se retrouverait sur un fond blanc. Une couleur de fond noire est donc posée sous la photo (`background-color`).
- Sur les fiches, chaque page donne sa photo dans une variable (`--photo`) : une seule règle pour le voile, une ligne par fiche pour la photo.
- La photo étant un fond CSS, elle n’a pas d’`alt` : elle est décorative, et l’information est portée par le texte de l’accroche.

## L’accessibilité

- Les formulaires ont tous un `<label>` visible ; les champs ont le bon `type` (`email`, `tel`) pour afficher le bon clavier sur mobile, et `autocomplete` pour la saisie automatique.
- La case de consentement est dans son `<label>` : toute la ligne est cliquable.
- Le lien de la page en cours porte `aria-current="page"` ; les deux `nav` ont un `aria-label` pour être distinguées (navigation principale, liens du pied de page).
- Focus visible au clavier sur tous les liens et boutons (`:focus-visible`), en jaune sur les fonds sombres.
- Cibles tactiles d’au moins 44 px (boutons de 48 px, liens du pied de page).
- La vidéo ne démarre pas seule, a des sous-titres (`<track>`) et une description textuelle, car elle n’a pas de son.
- Pertes dues à l’interdiction des `id` : plus de lien d’évitement « Aller au contenu », plus d’`aria-labelledby` sur les sections, plus d’`aria-describedby` sur l’aide du courriel (l’aide est passée dans le `<label>`).

## Le poids des pages

- Les photos du kit (`medias/`, environ 4,1 Mo) ont été réexportées dans `images/` en **WebP**, à la taille d’affichage, **150 Ko maximum** chacune (règle du R111 TP 1) : 800 px pour les cartes, 1 200 px pour les fiches et la galerie, 1 600 px pour l’accroche. Total : environ 0,8 Mo (contre 1,2 Mo en JPEG).
- Difficulté : un premier script d’export calculait le rapport de réduction en nombres entiers, ce qui a donné des images vides. Corrigé en forçant un calcul décimal.
- Les images ont `width` et `height` (pas de décalage pendant le chargement) et `loading="lazy"` sous la ligne de flottaison.
- La vidéo est la version 960 px (5,7 Mo au lieu de 71 Mo en 4K), avec `preload="none"` : elle ne se télécharge que si on lance la lecture.
- Les polices sont hébergées sur le site et limitées à quatre graisses (environ 88 Ko au total), sans appel à Google Fonts.
- L’accroche passe de 324 Ko (JPEG) à 149 Ko (WebP, 1 600 px).
- Les polices du premier écran sont préchargées (`<link rel="preload">`, R111 TP 5).

## Le JavaScript

- Premier jet : un menu burger en JavaScript (`js/menu.js`). Remplacé par le **menu en `popover`** vu en R112 TP 2 : il s’ouvre, se ferme, se ferme avec Échap et rend le focus au bouton **sans JavaScript**. Le panneau apparaît en fondu (`@starting-style`, `allow-discrete`), les barres se changent en croix en CSS, et la page ne défile plus tant qu’il est ouvert (`html:has(... :popover-open)`).
- Jeudi : le carrousel des prochains ateliers (`js/carousel.js`), repris du R112 TP 3 : `flex` + `overflow-x` + `scroll-snap` en CSS, `scrollBy()` avec la largeur d’un item (`clientWidth`, plus l’espace entre les cartes) en JavaScript. Ajouts : la largeur est recalculée à chaque clic (elle change si on zoome), le défilement n’est plus animé si l’utilisateur a demandé moins d’animations (`prefers-reduced-motion`), et « Atelier 1 sur 3 » se met à jour, annoncé par `aria-live="polite"`.
- Sans JavaScript, la liste reste une liste qu’on fait défiler au doigt.
- Vendredi : la **lightbox** des fiches (ticket #3), reprise du R112 TP 5 : un `<dialog id="lightbox">` ouvert avec `showModal()`, un seul écouteur de clic sur la page (`evt.target.closest(...)`, comme le `matches()` du TP) et l’adresse de la photo lue dans le lien. Ajouts par rapport au TP : boutons précédent / suivant (on boucle après la dernière photo), bouton fermer, légende affichée seulement quand la photo en a une, « Photo 1 sur 3 » annoncé par `aria-live`, flèches du clavier. Échap ferme tout seul et le navigateur rend le focus à la photo cliquée : on revient à la fiche au même endroit.
- Les photos sont des liens vers l’image en grand : sans JavaScript, elles s’ouvrent quand même. La grande photo étant un fond CSS (défi), on l’ouvre par un lien « Agrandir la photo » dont la zone cliquable couvre tout l’en-tête.
- Le JavaScript est rangé dans `src/js/` (consigne de l’agence) : `src/js/carousel.js` et `src/js/lightbox.js`, chacun avec, en commentaire, les pages où on le voit.

## L’IA

Outil utilisé : Claude Opus(Anthropic).

Ce que l’IA a produit :
- à partir de `CONTENU.md`, adaptation à la consigne « sans class, id ni blockquote » ;
- le script d’export des photos et l’export lui-même ;
- la recherche et le téléchargement de la vidéo (Pexels, cottonbro studio), et ses sous-titres : la vidéo n’ayant pas de son, les sous-titres racontent la scène, ils ont été écrits par l’IA à partir d’images extraites de la vidéo ;
- le CSS (`css/style.css`), le script du menu (`js/menu.js`) et le téléchargement des polices ;
- une première rédaction de ces notes, à partir de notre conversation ;
- jeudi : la demande du client dans la maquette et dans le site, la mise en forme des pages intérieures, le défi sur les fiches et le carrousel (d’après le R112 TP 3) ;
- mercredi soir : la relecture des 10 TP de R111 et R112, pour me donner des consignes de remplacement de ce on peux mettre dans le code (menu en JS, grille, icônes en `mask`, sélecteurs sans classes) par les techniques des TP, l’export WebP, le favicon, la page 404, le plan d’accès et l’hébergeur.

Ce que j’ai décidé ou fait :
- appliquer la consigne du prof sur les `class`, `id` et `blockquote` ;
- reconnecter Figma avec mon compte pour que la maquette serve de référence ;
- choisir de faire chercher la vidéo par l’IA, garder l’hébergeur (Netlify) et le logo (WebP) pour plus tard ;
- relire ces notes et les compléter avec mes mots ;
- demander à l’IA de reprendre ce qu’on a fait en TP plutôt que du code jamais vu.

Limites constatées :
- l’IA s’est trompée deux fois et a dû se corriger (export des images, ordre de la `figcaption` dans la vidéo) : il faut relire ce qu’elle produit ;
- le validateur W3C n’a pas pu être lancé depuis l’IA : la validation est à faire moi-même.