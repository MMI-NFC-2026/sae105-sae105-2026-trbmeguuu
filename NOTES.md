# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

- La maquette Figma sert de référence : couleurs, polices, tailles et espacements ont été relevés dans ses variables (noir `#0d0d0d`, rouge `#d0182a`, jaune `#ffe600`, fond `#f1f1ee` ; Barlow et Barlow Condensed ; échelle 14 / 16 / 20 / 28 / 40 / 56 px ; espaces de 4 à 32 px ; aucun arrondi).
- Difficulté : la lecture de la maquette depuis Claude échouait, car le connecteur Figma était relié au compte d’une autre personne. Il a fallu le reconnecter avec mon propre compte.
- Reste à faire dans Figma : dessiner la page 404 et les logos des partenaires, puis reporter la demande du client (jeudi).

## Le HTML

- Sept pages en HTML sémantique : `header`, `nav`, `main`, `footer`, `article` pour les cartes, `ol` pour les étapes, `dl` pour les infos pratiques, `time` pour les dates, `figure` / `figcaption` pour les photos, la vidéo et les citations.
- Les textes sont repris exactement de `CONTENU.md`. Les espaces insécables sont écrites `&nbsp;` pour ne pas disparaître (avant `:` `;` `?` et à l’intérieur des guillemets « »).
- Consigne du prof : pas de `class`, pas d’`id`, pas de `blockquote`. Conséquences : les champs de formulaire sont placés à l’intérieur de leur `<label>` (le lien entre l’étiquette et le champ se fait sans `id`) ; les citations sont faites avec `figure` + `p` + `figcaption`.
- Le menu burger a demandé d’ajouter un `<button>` dans l’en-tête des sept pages.
- À faire : passer les sept pages au validateur W3C ; compléter l’hébergeur (Netlify) dans les mentions légales ; ajouter le plan d’accès (l’adresse du client est fictive : le plan dessiné dans Figma servira d’image).

## Le CSS

- Le système est posé en variables en haut de `css/style.css`, nommées par rôle comme dans Figma (`--texte`, `--accent`, `--taille-affiche`, `--espace-xl`…). La base vient du TP 4 / TP 5 (BBrands), adaptée à la charte.
- Le site s’adapte au zoom : tailles de texte et espacements en `rem`, `line-height` sans unité, médias limités à `max-width: 100%`, `min-height` au lieu de hauteurs fixes, points de rupture en `em`. Seule la gouttière (20 px) reste en px. Vérifié à une largeur de 320 px (zoom à 400 % sur un écran de 1280 px) : rien ne déborde, les cartes s’empilent et le menu repasse en burger.
- Sans classes, tout est ciblé par balise et par position : `main > section:first-child` pour l’accroche, `article:has(> img)` pour une carte, `main section > a:last-child` pour les boutons. C’est plus fragile : si l’ordre des sections change dans le HTML, il faut revoir les sélecteurs.
- Mise en page pensée d’abord pour le mobile (360 px, comme la maquette), puis une adaptation à partir de 60em : menu en ligne, cartes en grille de trois colonnes.
- Marge latérale unique : `max(20px, (100% - 1120px) / 2)`, qui donne 20 px sur mobile et centre le contenu sur grand écran.
- Les icônes (Lucide) sont posées en CSS avec `mask` : elles prennent la couleur du texte sans toucher au HTML.

## Le défi de ma charte

- Charte « Contrasté énergique » : texte sur image, accroche plein cadre, lisible sur toute la photo.
- Réalisé sur l’accueil avec deux fonds superposés : un `linear-gradient()` au-dessus de la photo (`url()`). Le voile reprend les trois valeurs de la maquette : noir à 15 % en haut, 55 % au milieu, 92 % en bas.
- Le voile fonce là où se trouve le texte : au moins 55 % de noir derrière le titre (contraste d’environ 4,7:1 même sur un pixel blanc de la photo), 92 % derrière le chapô et le bouton.
- Le piège d’accessibilité : si la photo ne se charge pas, le texte blanc se retrouverait sur un fond blanc. Une couleur de fond noire est donc posée sous la photo (`background-color`).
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

- Les photos du kit (`medias/`, environ 4,1 Mo) ont été réexportées dans `images/` à la taille d’affichage : 800 px pour les cartes, 1 200 px pour les photos des fiches et la galerie, 1 920 px pour l’accroche. Total : environ 1,2 Mo.
- Difficulté : un premier script d’export calculait le rapport de réduction en nombres entiers, ce qui a donné des images vides. Corrigé en forçant un calcul décimal.
- Les images ont `width` et `height` (pas de décalage pendant le chargement) et `loading="lazy"` sous la ligne de flottaison.
- La vidéo est la version 960 px (5,7 Mo au lieu de 71 Mo en 4K), avec `preload="none"` : elle ne se télécharge que si on lance la lecture.
- Les polices sont hébergées sur le site et limitées à quatre graisses (environ 88 Ko au total), sans appel à Google Fonts.
- Piste d’amélioration : l’accroche pèse encore 324 Ko, on peut la compresser davantage.

## Le JavaScript

- `js/menu.js` gère le menu burger : le bouton ouvre et ferme le menu, met à jour `aria-expanded` (annoncé par les lecteurs d’écran), et la touche Échap referme le menu.
- Amélioration progressive : sans JavaScript, le bouton reste caché (`hidden`) et le menu reste affiché ; c’est le script qui replie le menu au chargement.
- À faire jeudi : le carrousel des prochains ateliers (boutons « Atelier précédent » / « Atelier suivant », position annoncée avec `aria-live`).

## L’IA

Outil utilisé : Claude Opus 5.5 (Anthropic), dans Claude Code (VS Code).

Ce que l’IA a produit :
- à partir de `CONTENU.md`, adaptation à la consigne « sans class, id ni blockquote » ;
- le script d’export des photos et l’export lui-même ;
- la recherche et le téléchargement de la vidéo (Pexels, cottonbro studio), et ses sous-titres : la vidéo n’ayant pas de son, les sous-titres racontent la scène, ils ont été écrits par l’IA à partir d’images extraites de la vidéo ;
- le CSS (`css/style.css`), le script du menu (`js/menu.js`) et le téléchargement des polices ;
- une première rédaction de ces notes, à partir de notre conversation.

Ce que j’ai décidé ou fait :
- appliquer la consigne du prof sur les `class`, `id` et `blockquote` ;
- reconnecter Figma avec mon compte pour que la maquette serve de référence ;
- choisir de faire chercher la vidéo par l’IA, garder l’hébergeur (Netlify) et le logo (WebP) pour plus tard ;
- relire ces notes et les compléter avec mes mots.

Limites constatées :
- l’IA s’est trompée deux fois et a dû se corriger (export des images, ordre de la `figcaption` dans la vidéo) : il faut relire ce qu’elle produit ;
- le validateur W3C n’a pas pu être lancé depuis l’IA : la validation est à faire moi-même.
