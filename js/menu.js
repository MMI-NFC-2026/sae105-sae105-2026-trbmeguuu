// Menu burger — Clé de 15
// Sans JavaScript, le bouton reste caché (attribut hidden) et le menu reste affiché :
// le site fonctionne quand même. Avec JavaScript, on montre le bouton et on replie le menu.

const bouton = document.querySelector('header button');
const menu = document.querySelector('header nav');

bouton.hidden = false;
menu.hidden = true;

bouton.addEventListener('click', () => {
  const ouvert = bouton.getAttribute('aria-expanded') === 'true';
  bouton.setAttribute('aria-expanded', String(!ouvert)); // annonce « développé / réduit » aux lecteurs d'écran
  menu.hidden = ouvert;
});

// La touche Échap referme le menu et rend le focus au bouton.
document.addEventListener('keydown', (evenement) => {
  if (evenement.key === 'Escape' && bouton.getAttribute('aria-expanded') === 'true') {
    bouton.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    bouton.focus();
  }
});
