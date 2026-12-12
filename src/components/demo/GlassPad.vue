<script setup lang="ts">
import { ref, watch } from "vue";
import { demo, keyIcons, type Finish, type KeyId, type Target } from "@/content/demo";
import type { Arrow } from "@/composables/useRoomDemo";

/**
 * Pavé dessiné d'après le Loxone Touch Pure Flex (page produit Loxone) :
 * - carré de verre aux angles presque vifs, quatre teintes ;
 * - pictogrammes rétroéclairés en grille 3 × 3, chacun avec son petit texte ;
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
}>();

const emit = defineEmits<{
  press: [key: KeyId];
  arrowDown: [arrow: Arrow];
  arrowUp: [lifted: boolean];
  arrowKey: [arrow: Arrow];
}>();

const finish = ref<Finish>("anthracite");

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
  <div class="grid justify-items-center gap-4">
    <div class="glass" :data-finish="finish" role="group" :aria-label="demo.padLabel">
      <button
        v-for="k in demo.keys"
        :key="k.id"
        type="button"
        class="touch"
        :class="{ glow: glowing === k.id, selected: selected === k.id }"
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

    <!-- Teinte du verre -->
    <div
      class="flex flex-wrap items-center justify-center gap-x-1 gap-y-2 text-sm text-muted"
      role="radiogroup"
      :aria-label="demo.finishLabel"
    >
      <button
        v-for="f in demo.finishes"
        :key="f.id"
        type="button"
        role="radio"
        class="flex items-center gap-1.5 rounded-full px-2 py-1 transition-colors hover:text-base-content"
        :class="finish === f.id ? 'text-base-content' : ''"
        :aria-checked="finish === f.id"
        @click="finish = f.id"
      >
        <span
          class="swatch size-4 rounded-full"
          :data-finish="f.id"
          :class="finish === f.id ? 'ring-2 ring-base-content ring-offset-2 ring-offset-base-200' : ''"
          aria-hidden="true"
        />
        {{ f.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Verre trempé satiné 90 × 90 mm, angles presque vifs ; teinte par data-finish */
.glass {
  --glass: linear-gradient(155deg, #2f3236 0%, #26292d 55%, #1e2023 100%);
  --edge: #15171a;
  --icon: rgb(255 255 255 / 0.92);
  --icon-shadow: 0 0 6px rgb(255 255 255 / 0.25);
  --label: rgb(255 255 255 / 0.62);
  --dot-off: rgb(255 255 255 / 0.1);
  --dot-on: #fff;
  --sheen: 0.1;
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  align-items: center;
  aspect-ratio: 1;
  width: min(100%, 20rem);
  padding: 7% 6% 5%;
  user-select: none;
  -webkit-touch-callout: none;
  background: var(--glass);
  border-radius: 0.3rem;
  box-shadow:
    0 0 0 1px var(--edge),
    inset 0 1px 0 rgb(255 255 255 / 0.08),
    0 2px 3px rgb(12 21 36 / 0.18),
    0 14px 28px rgb(12 21 36 / 0.16),
    0 34px 60px rgb(12 21 36 / 0.12);
}
.glass[data-finish="or"] {
  --glass: linear-gradient(155deg, #dcc49a 0%, #cfb284 55%, #c2a273 100%);
  --edge: #b2925f;
  --icon: #fffdf8;
  --icon-shadow: 0 0 0.8px rgb(92 64 20 / 0.9);
  --label: rgb(255 253 248 / 0.9);
  --dot-off: rgb(255 255 255 / 0.2);
  --sheen: 0.35;
}
.glass[data-finish="blanc-velours"] {
  --glass: linear-gradient(155deg, #e6e9e6 0%, #dcdfdc 55%, #d2d6d3 100%);
  --edge: #c3c8c5;
  --icon: #fff;
  --icon-shadow: 0 0 0.8px rgb(40 48 56 / 0.85);
  --label: #fff;
  --dot-off: rgb(255 255 255 / 0.45);
  --sheen: 0.45;
}
.glass[data-finish="blanc-signal"] {
  --glass: linear-gradient(155deg, #fbfbfb 0%, #f3f4f4 55%, #e9ebec 100%);
  --edge: #d6dadd;
  --icon: #fff;
  --icon-shadow: 0 0 0.8px rgb(40 48 56 / 0.95);
  --label: #fff;
  --dot-off: rgb(12 21 36 / 0.06);
  --sheen: 0.6;
}
/* Reflet du verre */
.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(125deg, transparent 0 40%, rgb(255 255 255 / 0.55) 48%, transparent 60%);
  opacity: var(--sheen);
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
.glass:is([data-finish="blanc-signal"], [data-finish="blanc-velours"]) .led[data-lit="true"] {
  box-shadow:
    0 0 4px rgb(255 255 255 / 0.9),
    0 0 0 0.5px rgb(12 21 36 / 0.3);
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
.glass:is([data-finish="blanc-signal"], [data-finish="blanc-velours"], [data-finish="or"]) .matrix {
  filter: drop-shadow(0 0 0.6px rgb(40 48 56 / 0.9)) drop-shadow(0 0 0.6px rgb(40 48 56 / 0.6));
}

/* Pastilles du choix de teinte */
.swatch[data-finish="anthracite"] {
  background: #2a2d31;
}
.swatch[data-finish="or"] {
  background: #cfb284;
}
.swatch[data-finish="blanc-velours"] {
  background: #dcdfdc;
  box-shadow: inset 0 0 0 1px rgb(12 21 36 / 0.15);
}
.swatch[data-finish="blanc-signal"] {
  background: #f7f8f8;
  box-shadow: inset 0 0 0 1px rgb(12 21 36 / 0.15);
}
</style>
