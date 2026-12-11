// *** CAROUSEL *** — repris du R112 TP 3, adapté aux cartes d'ateliers de l'accueil
// Page où on le voit : index.html (accueil), section « Les prochains ateliers ».
// En ligne : <URL du site>/index.html — compléter quand le site est publié sur Netlify.
const carousel = document.querySelector(".carousel__container");
const prevButton = document.querySelector(".carousel__button--prev");
const nextButton = document.querySelector(".carousel__button--next");
const numero = document.querySelector(".carousel__numero");

// Si l'utilisateur a demandé moins d'animations, on défile sans glissement
const comportement = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

// Largeur de défilement d'un item : sa largeur + l'espace entre deux cartes.
// On la recalcule à chaque clic : elle change si on zoome ou si on tourne le téléphone.
function largeurItem() {
  const premierItem = document.querySelector(".carousel__item");
  const espace = parseFloat(getComputedStyle(carousel).columnGap) || 0;
  return premierItem.clientWidth + espace;
}

if (carousel) {
  // Scroll au clic sur le bouton précédent
  prevButton.addEventListener("click", () => {
    carousel.scrollBy({ left: -largeurItem(), behavior: comportement });
  });

  // Scroll au clic sur le bouton suivant
  nextButton.addEventListener("click", () => {
    carousel.scrollBy({ left: largeurItem(), behavior: comportement });
  });

  // Met à jour « Atelier 1 sur 3 » quand la liste défile (au clic ou au doigt)
  carousel.addEventListener("scroll", () => {
    const position = Math.round(carousel.scrollLeft / largeurItem()) + 1;
    numero.textContent = position;
  });
}
