<script setup lang="ts">
import { onBeforeUnmount } from "vue";
import { demo, type Finish } from "@/content/demo";
import type { Arrow } from "@/composables/useRoomDemo";

/**
 * Interrupteur dessiné d'après le Loxone Touch Pure (« interrupteur standard », page produit Loxone) :
 * cinq points tactiles, la lumière au centre, les ombrages à gauche (∧ ∨), la musique à droite (+ −).
 * Simple clic au centre : allume ou éteint ; double clic : tout s'éteint dans la pièce.
 */
const props = defineProps<{
  finish: Finish;
  /** Quelque chose joue : « + » monte le volume, sinon il lance le scénario Musique */
  playing: boolean;
}>();

const emit = defineEmits<{
  light: [];
  leave: [];
  musicStart: [];
  arrowDown: [arrow: Arrow, target: "ombrage" | "volume"];
  arrowUp: [lifted: boolean];
  arrowKey: [arrow: Arrow, target: "ombrage" | "volume"];
}>();

// Simple ou double clic au centre : on attend un court instant avant de décider
const DOUBLE_MS = 280;
let clickTimer: ReturnType<typeof setTimeout> | undefined;
function onCenter() {
  if (clickTimer) {
    clearTimeout(clickTimer);
    clickTimer = undefined;
    emit("leave");
    return;
  }
  clickTimer = setTimeout(() => {
    clickTimer = undefined;
    emit("light");
  }, DOUBLE_MS);
}
onBeforeUnmount(() => clearTimeout(clickTimer));

type Zone = { arrow: Arrow; target: "ombrage" | "volume"; label: string; path: string; area: string };
const zones: Zone[] = [
  { arrow: "up", target: "ombrage", label: demo.pure.shadeUp, path: "M7 14l5-5 5 5", area: "up-left" },
  { arrow: "down", target: "ombrage", label: demo.pure.shadeDown, path: "M7 10l5 5 5-5", area: "down-left" },
  { arrow: "up", target: "volume", label: demo.pure.volumeUp, path: "M12 6.5v11M6.5 12h11", area: "up-right" },
  { arrow: "down", target: "volume", label: demo.pure.volumeDown, path: "M6.5 12h11", area: "down-right" },
];

function down(z: Zone) {
  // « + » sur une musique arrêtée : la lance
  if (z.target === "volume" && z.arrow === "up" && !props.playing) return emit("musicStart");
  emit("arrowDown", z.arrow, z.target);
}
/** Clic sans pointeur (clavier : Entrée, Espace) */
function onClick(e: MouseEvent, z: Zone) {
  if (e.detail !== 0) return;
  if (z.target === "volume" && z.arrow === "up" && !props.playing) return emit("musicStart");
  emit("arrowKey", z.arrow, z.target);
}
</script>

<template>
  <div class="lx-glass pure" :data-finish="finish" role="group" :aria-label="demo.pure.label">
    <!-- Séparateurs gravés de part et d'autre du centre, comme sur le produit -->
    <i class="rule left" aria-hidden="true" />
    <i class="rule right" aria-hidden="true" />

    <button
      v-for="z in zones"
      :key="z.label"
      type="button"
      class="zone"
      :class="z.area"
      :aria-label="z.label"
      @pointerdown.prevent="down(z)"
      @pointerup="emit('arrowUp', true)"
      @pointerleave="emit('arrowUp', false)"
      @pointercancel="emit('arrowUp', false)"
      @contextmenu.prevent
      @click="onClick($event, z)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="z.path" /></svg>
    </button>

    <button type="button" class="zone center" :aria-label="demo.pure.light" @click="onCenter">
      <!-- Pictogramme lumière à rayons, centré -->
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="1.2" />
        <path
          d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3M6.7 6.7l2.1 2.1M15.2 15.2l2.1 2.1M6.7 17.3l2.1-2.1M15.2 8.8l2.1-2.1"
        />
      </svg>
    </button>
  </div>
</template>

<style src="./glass.css"></style>

<style scoped>
/* Cinq zones : quatre coins et le centre */
.pure {
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  grid-template-rows: 1fr 1fr;
  grid-template-areas:
    "up-left center up-right"
    "down-left center down-right";
  width: min(100%, 17rem);
  padding: 6%;
}
.zone {
  display: grid;
  place-items: center;
  border-radius: 0.5rem;
  color: var(--icon);
  cursor: pointer;
  touch-action: none;
}
.up-left {
  grid-area: up-left;
}
.down-left {
  grid-area: down-left;
}
.up-right {
  grid-area: up-right;
}
.down-right {
  grid-area: down-right;
}
.center {
  grid-area: center;
  touch-action: manipulation;
}
.zone svg {
  width: 1.5rem;
  height: 1.5rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(var(--icon-shadow)) drop-shadow(var(--icon-shadow));
  opacity: 0.8;
  transition:
    opacity 0.2s var(--ease-standard),
    filter 0.2s var(--ease-standard);
}
.center svg {
  width: 2.2rem;
  height: 2.2rem;
}
.center svg circle {
  fill: currentColor;
}
.zone:hover svg,
.zone:active svg {
  opacity: 1;
}
.zone:active svg {
  filter: drop-shadow(0 0 5px rgb(255 255 255 / 0.95)) drop-shadow(0 0 10px rgb(243 183 99 / 0.6));
}
.zone:focus-visible {
  outline: 2px solid var(--icon);
  outline-offset: -2px;
}
/* Traits gravés à mi-hauteur, sur les bords gauche et droit */
.rule {
  position: absolute;
  top: 50%;
  width: 22%;
  height: 1px;
  background: var(--icon);
  opacity: 0.35;
  pointer-events: none;
}
.rule.left {
  left: 0;
}
.rule.right {
  right: 0;
}
</style>
