// *** LIGHTBOX *** — reprise du R112 TP 5 (dialog + showModal), demande du client (ticket #3)
// Pages où on la voit : atelier-crevaison.html et atelier-freins.html
// (la grande photo de la fiche et les deux photos de la galerie « En images »).
// En ligne : <URL du site>/atelier-crevaison.html et <URL du site>/atelier-freins.html
// — compléter quand le site est publié sur Netlify.

const lightBox = document.querySelector("#lightbox");

if (lightBox) {
  const lightBoxImg = lightBox.querySelector(".lightbox__image");
  const legende = lightBox.querySelector(".lightbox__legende");
  const position = lightBox.querySelector(".lightbox__position");
  const prevButton = lightBox.querySelector(".lightbox__bouton--prev");
  const nextButton = lightBox.querySelector(".lightbox__bouton--next");
  const closeButton = lightBox.querySelector(".lightbox__bouton--fermer");

  // Toutes les photos de la fiche qui s'ouvrent en grand, dans l'ordre de la page
  const photos = [...document.querySelectorAll("[data-lightbox]")];
  let index = 0;

  // Affiche la photo n° i (en bouclant : après la dernière, on revient à la première)
  function afficher(i) {
    index = (i + photos.length) % photos.length;
    const lien = photos[index];
    const miniature = lien.querySelector("img:not([alt=''])");

    lightBoxImg.src = lien.href;
    lightBoxImg.alt = lien.dataset.alt || (miniature ? miniature.alt : "");

    // La légende, seulement quand la photo en a une
    legende.textContent = lien.dataset.legende || "";
    legende.hidden = !lien.dataset.legende;

    position.textContent = `Photo ${index + 1} sur ${photos.length}`;
  }

  // Comme dans le TP : un seul écouteur sur la page, qui repère les clics sur les photos.
  // closest() trouve le lien même si on a cliqué sur l'image qu'il contient.
  document.body.addEventListener("click", (evt) => {
    const lien = evt.target.closest("[data-lightbox]");
    if (!lien) return;
    evt.preventDefault(); // sans JavaScript, le lien ouvre simplement l'image
    afficher(photos.indexOf(lien));
    lightBox.showModal();
  });

  prevButton.addEventListener("click", () => afficher(index - 1));
  nextButton.addEventListener("click", () => afficher(index + 1));

  // Fermer : le navigateur rend le focus à la photo cliquée, la page n'a pas bougé
  closeButton.addEventListener("click", () => lightBox.close());

  // Un clic sur le fond sombre (en dehors de la photo et des boutons) ferme aussi, comme dans le TP
  lightBox.addEventListener("click", (evt) => {
    if (evt.target === lightBox) lightBox.close();
  });

  // Au clavier : flèches gauche et droite. Échap ferme déjà tout seul (c'est un dialog).
  lightBox.addEventListener("keydown", (evt) => {
    if (evt.key === "ArrowLeft") afficher(index - 1);
    if (evt.key === "ArrowRight") afficher(index + 1);
  });
}
