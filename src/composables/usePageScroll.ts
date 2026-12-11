import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";

/** Hauteur de l'en-tête, lue depuis la variable CSS --nav-h (main.css) */
function navHeight() {
  const rem = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 4;
  return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}

/**
 * Position de lecture de la page d'accueil, pour l'en-tête et la barre d'action mobile :
 * - overHero : l'en-tête est encore au-dessus du haut de page sombre (#top) ;
 * - reachedContact : la section contact (#contact) arrive à l'écran.
 * Au pré-rendu (pas de fenêtre), la page est considérée tout en haut.
 */
export function usePageScroll() {
  const route = useRoute();
  const overHero = ref(route.name === "home");
  const reachedContact = ref(false);

  function update() {
    const hero = document.getElementById("top");
    overHero.value = !!hero && hero.getBoundingClientRect().bottom > navHeight();
    const contact = document.getElementById("contact");
    reachedContact.value = !!contact && contact.getBoundingClientRect().top < window.innerHeight * 0.9;
  }

  onMounted(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  });
  onBeforeUnmount(() => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  });
  // Nouvelle page : le contenu change après le rendu
  watch(
    () => route.fullPath,
    () => requestAnimationFrame(update),
  );

  return { overHero, reachedContact };
}
