<script setup lang="ts">
import { ref, watch } from "vue";
import { demo, keyIcons, type Finish, type KeyId, type Target } from "@/content/demo";
import type { Arrow } from "@/composables/useRoomDemo";

/**
 * Pavé dessiné d'après le Loxone Touch Pure Flex (page produit Loxone) :
 * - carré de verre aux angles presque vifs, deux teintes ;
 * - neuf pictogrammes rétroéclairés en grille 3 × 3, chacun avec son petit texte :
 *   les trois fonctions en haut, un trait gravé, puis six scénarios prédéfinis ;
 * - trois LED d'état, sous les touches dont elles montrent l'état ;
 * - rangée du bas : flèche bas, écran à matrice LED, flèche haut.
 * Principe : une pression active la commande et la sélectionne, les flèches règlent la fonction sélectionnée.
 * Composant d'affichage : l'état vit dans useRoomDemo.
 */
const props = defineProps<{
  /** Texte de l'écran à matrice LED */
  display: string;
  /** Fonction que règlent les flèches (rétroéclairage renforcé) */
  selected: Target;
  /** LED d'état allumées */
  leds: Partial<Record<KeyId, boolean>>;
  /** Fonction active ou sélectionnée, pour les lecteurs d'écran (aria-pressed) */
  pressed: Record<KeyId, boolean>;
  last: KeyId | null;
  presses: number;
  /** Teinte du verre */
  finish: Finish;
}>();

/** Première rangée : les fonctions qu'on règle ; en dessous, les scénarios prédéfinis */
const isFunction = (id: KeyId) => id === "lumiere" || id === "ombrage" || id === "climat";

const emit = defineEmits<{
  press: [key: KeyId];
  arrowDown: [arrow: Arrow];
  arrowUp: [lifted: boolean];
  arrowKey: [arrow: Arrow];
}>();

// Bref rétroéclairage de la touche touchée
const glowing = ref<KeyId | null>(null);
let glowTimer: ReturnType<typeof setTimeout> | undefined;
watch(
  () => props.presses,
  () => {
    const key = props.last;
    glowing.value = null;
    requestAnimationFrame(() => (glowing.value = key));
    clearTimeout(glowTimer);
    glowTimer = setTimeout(() => (glowing.value = null), 1400);
  },
);

/** Clic sans pointeur (clavier : Entrée, Espace) */
function onArrowClick(e: MouseEvent, arrow: Arrow) {
  if (e.detail === 0) emit("arrowKey", arrow);
}
const arrows = [
  { arrow: "down", path: "M6 9.5l6 6 6-6", col: "col-start-1" },
  { arrow: "up", path: "M6 14.5l6-6 6 6", col: "col-start-3" },
] as const;
</script>

<template>
  <div class="lx-glass glass" :data-finish="finish" role="group" :aria-label="demo.padLabel">
    <button
      v-for="k in demo.keys"
      :key="k.id"
      type="button"
      class="touch"
      :class="{ glow: glowing === k.id, selected: selected === k.id, fn: isFunction(k.id) }"
      :aria-label="k.name"
      :aria-pressed="pressed[k.id]"
      @click="emit('press', k.id)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="keyIcons[k.id]" /></svg>
      <span class="label" aria-hidden="true">{{ k.label }}</span>
      <i v-if="k.id in leds" class="led" :data-lit="leds[k.id]" aria-hidden="true" />
    </button>

    <!-- Rangée du bas : flèche bas · écran à matrice LED · flèche haut -->
    <button
      v-for="a in arrows"
      :key="a.arrow"
      type="button"
      class="touch arrow"
      :class="a.col"
      :aria-label="demo.arrows[a.arrow]"
      @pointerdown.prevent="emit('arrowDown', a.arrow)"
      @pointerup="emit('arrowUp', true)"
      @pointerleave="emit('arrowUp', false)"
      @pointercancel="emit('arrowUp', false)"
      @contextmenu.prevent
      @click="onArrowClick($event, a.arrow)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="a.path" /></svg>
    </button>
    <p class="matrix" aria-hidden="true">{{ display }}</p>
  </div>
</template>

<style src="./glass.css"></style>

<style scoped>
/* Disposition du Touch Pure Flex : trois colonnes, trois rangées de touches et la rangée de l'écran */
.glass {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  align-items: center;
  padding: 7% 6% 5%;
}

/* Touche : pictogramme rétroéclairé, petit texte dessous, éventuelle LED d'état */
.touch {
  position: relative;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.3rem;
  height: 100%;
  border-radius: 0.5rem;
  color: var(--icon);
  cursor: pointer;
}
.touch svg {
  width: 1.55rem;
  height: 1.55rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.15;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(var(--icon-shadow)) drop-shadow(var(--icon-shadow));
  transition: filter 0.25s var(--ease-standard);
}
.label {
  color: var(--label);
  font-size: 0.6rem;
  line-height: 1;
  letter-spacing: 0.02em;
  text-shadow: var(--icon-shadow), var(--icon-shadow);
}
.led {
  position: absolute;
  bottom: 6%;
  width: 0.25rem;
  height: 0.25rem;
  border-radius: 50%;
  background: var(--dot-off);
  transition:
    background-color 0.25s var(--ease-standard),
    box-shadow 0.25s var(--ease-standard);
}
.led[data-lit="true"] {
  background: var(--dot-on);
  box-shadow: 0 0 5px rgb(255 255 255 / 0.9);
}
/* Trait gravé sous la rangée des fonctions : sépare fonctions et scénarios */
.touch.fn::before {
  content: "";
  position: absolute;
  right: 4%;
  bottom: 0;
  left: 4%;
  height: 1px;
  background: var(--icon);
  opacity: 0.22;
}

/* Fonction sélectionnée : rétroéclairage plus intense, les autres restent atténuées */
.touch:not(.arrow, .selected) svg {
  opacity: 0.72;
}
.touch.selected svg {
  filter: drop-shadow(var(--icon-shadow)) drop-shadow(0 0 4px rgb(255 255 255 / 0.85));
}
.touch:focus-visible {
  outline: 2px solid var(--icon);
  outline-offset: -2px;
}
.arrow {
  touch-action: none;
}
.arrow svg {
  width: 1.5rem;
  height: 1.5rem;
}
/* Rétroéclairage renforcé au toucher */
.touch.glow svg,
.arrow:active svg {
  filter: drop-shadow(0 0 5px rgb(255 255 255 / 0.95)) drop-shadow(0 0 10px rgb(243 183 99 / 0.6));
}
@media (prefers-reduced-motion: no-preference) {
  .touch.glow::after {
    content: "";
    position: absolute;
    inset: 8%;
    border-radius: 50%;
    pointer-events: none;
    background: radial-gradient(circle closest-side, rgb(255 255 255 / 0.22), transparent);
    animation: backlight 1.4s var(--ease-standard) forwards;
  }
}
@keyframes backlight {
  to {
    opacity: 0;
  }
}

/* Écran à matrice LED : grands caractères à points, entre les deux flèches */
.matrix {
  grid-row: 4;
  grid-column: 2;
  justify-self: center;
  color: var(--dot-on);
  font-size: 1.7rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  mask-image: radial-gradient(circle, #000 0 1.1px, transparent 1.4px);
  mask-size: 3px 3px;
  filter: drop-shadow(var(--icon-shadow));
}
</style>
