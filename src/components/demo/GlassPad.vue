<script setup lang="ts">
import { computed, nextTick, useTemplateRef, watch } from "vue";
import { demo, keyIcons, type KeyId, type LightLevel, type Scenario, type Sound } from "@/content/demo";

/**
 * Pavé de verre (inspiré du Touch Pure Flex) : six touches gravées, écran à points,
 * flèches et curseur d'ombrages. Composant d'affichage : l'état vit dans useRoomDemo.
 */
const props = defineProps<{
  light: LightLevel;
  shade: number;
  sound: Sound;
  tv: boolean;
  scenario: Scenario | null;
  /** Heure affichée pendant le mode Auto */
  clock: string | null;
  last: KeyId | null;
  presses: number;
  showPosition: boolean;
  smooth: boolean;
}>();

const emit = defineEmits<{
  press: [key: KeyId];
  hold: [dir: 1 | -1];
  release: [lifted: boolean];
  travel: [dir: 1 | -1];
  nudge: [delta: number];
  set: [pct: number];
}>();

const keysEl = useTemplateRef<HTMLElement>("keys");

const pressed = computed<Record<KeyId, boolean>>(() => ({
  lumiere: props.light > 0,
  musique: props.sound === "music",
  tele: props.tv,
  auto: props.clock !== null,
  cinema: props.scenario === "cinema",
  nuit: props.scenario === "nuit",
}));
const pct = computed(() => Math.round(props.shade));
const screen = computed(() => (props.showPosition ? `${pct.value} %` : (props.clock ?? demo.display)));
const valueText = computed(() => demo.shades.value.replace("{n}", String(pct.value)));

// Halo bref sur la touche pressée, rejoué à chaque appui
watch(
  () => props.presses,
  async () => {
    await nextTick();
    const el = keysEl.value?.querySelector<HTMLElement>(`[data-key="${props.last}"]`);
    if (!el) return;
    el.classList.remove("pulse");
    void el.offsetWidth;
    el.classList.add("pulse");
  },
);

/** Clic sans pointeur (clavier : Entrée, Espace) : course complète */
function onArrowClick(e: MouseEvent, dir: 1 | -1) {
  if (e.detail === 0) emit("travel", dir);
}

function onTrack(e: PointerEvent) {
  const track = e.currentTarget as HTMLElement;
  if (e.type === "pointerdown") track.setPointerCapture(e.pointerId);
  if (!track.hasPointerCapture(e.pointerId)) return;
  const rail = (track.firstElementChild ?? track).getBoundingClientRect();
  emit("set", ((e.clientY - rail.top) / rail.height) * 100);
}

const steps: Record<string, number> = {
  ArrowDown: 5,
  ArrowRight: 5,
  ArrowUp: -5,
  ArrowLeft: -5,
  PageDown: 20,
  PageUp: -20,
  End: 100,
  Home: -100,
};
function onTrackKey(e: KeyboardEvent) {
  const delta = steps[e.key];
  if (delta === undefined) return;
  e.preventDefault();
  emit("nudge", delta);
}
</script>

<template>
  <div class="glass-pad" role="group" :aria-label="demo.padLabel" :data-smooth="smooth">
    <p class="pad-screen" aria-hidden="true">
      <span class="flex gap-2">
        <i class="pad-led" :data-lit="light > 0" />
        <i class="pad-led" :data-lit="sound !== 'off'" />
        <i class="pad-led" :data-lit="tv" />
      </span>
      <span class="pad-matrix" :data-live="showPosition || clock !== null">{{ screen }}</span>
    </p>

    <div class="pad-body">
      <div ref="keys" class="pad-keys">
        <button
          v-for="k in demo.keys"
          :key="k.id"
          type="button"
          class="pad-key"
          :data-key="k.id"
          :aria-label="k.name"
          :aria-pressed="pressed[k.id]"
          @click="emit('press', k.id)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="keyIcons[k.id]" />
          </svg>
          <span aria-hidden="true">{{ k.label }}</span>
        </button>
      </div>

      <div class="pad-shades">
        <button
          type="button"
          class="pad-arrow"
          :aria-label="demo.shades.up"
          @pointerdown.prevent="emit('hold', -1)"
          @pointerup="emit('release', true)"
          @pointerleave="emit('release', false)"
          @pointercancel="emit('release', false)"
          @contextmenu.prevent
          @click="onArrowClick($event, -1)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 14.5l6-6 6 6" />
          </svg>
        </button>
        <div
          class="pad-track"
          role="slider"
          tabindex="0"
          aria-orientation="vertical"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="pct"
          :aria-valuetext="valueText"
          :aria-label="demo.shades.slider"
          @pointerdown.prevent="onTrack"
          @pointermove="onTrack"
          @pointerup="emit('release', false)"
          @pointercancel="emit('release', false)"
          @keydown="onTrackKey"
        >
          <span class="pad-rail">
            <i class="pad-level" :style="{ height: `${shade}%` }" />
            <i class="pad-thumb" :style="{ top: `${shade}%` }" />
          </span>
        </div>
        <button
          type="button"
          class="pad-arrow"
          :aria-label="demo.shades.down"
          @pointerdown.prevent="emit('hold', 1)"
          @pointerup="emit('release', true)"
          @pointerleave="emit('release', false)"
          @pointercancel="emit('release', false)"
          @contextmenu.prevent
          @click="onArrowClick($event, 1)"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.25"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9.5l6 6 6-6" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Verre trempé : dégradé froid, reflet oblique, relief par ombres empilées */
.glass-pad {
  --pad-ink: #66707e;
  --pad-ink-near: #364050;
  --pad-lit: var(--color-amber-deep);
  --pad-glow: rgb(243 183 99 / 0.95);
  --pad-groove: rgb(12 21 36 / 0.11);
  --pad-ridge: rgb(255 255 255 / 0.95);
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-rows: 2.75rem minmax(0, 1fr);
  aspect-ratio: 1;
  width: min(100%, 20rem);
  padding: 0.625rem;
  color: var(--pad-ink);
  user-select: none;
  -webkit-touch-callout: none;
  background: linear-gradient(165deg, #fff 0%, #f8fafb 46%, #edf0f4 100%);
  border: 1px solid #cbd2da;
  border-radius: 1.25rem;
  box-shadow:
    inset 0 1px #fff,
    inset 1px 0 rgb(255 255 255 / 0.7),
    inset 0 -3px 2px rgb(12 21 36 / 0.04),
    0 1px #e4e8ed,
    0 2px #d3d9e0,
    0 3px #c6cdd6,
    0 5px 6px rgb(12 21 36 / 0.07),
    0 12px 18px rgb(12 21 36 / 0.08),
    0 26px 40px rgb(12 21 36 / 0.09),
    0 48px 72px rgb(12 21 36 / 0.05);
}
.glass-pad::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(118deg, transparent 0 34%, rgb(255 255 255 / 0.9) 45%, transparent 58%);
}
.glass-pad > * {
  position: relative;
  z-index: 1;
}

/* Écran : trois voyants et un afficheur à points */
.pad-screen {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 0.75rem;
}
.pad-led {
  width: 0.3125rem;
  height: 0.3125rem;
  border-radius: 50%;
  background: var(--pad-groove);
  box-shadow:
    inset 0 1px 1px rgb(12 21 36 / 0.25),
    0 1px 0 var(--pad-ridge);
  transition:
    background-color 0.25s var(--ease-standard),
    box-shadow 0.25s var(--ease-standard);
}
.pad-led[data-lit="true"] {
  background: var(--color-glow);
  box-shadow:
    0 0 6px var(--pad-glow),
    0 0 1px var(--pad-lit);
}
.pad-matrix {
  color: var(--color-ink-2);
  font-size: 1.0625rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  mask-image: radial-gradient(circle, #000 0 0.8px, transparent 1px);
  mask-size: 2px 2px;
  transition: color 0.2s var(--ease-standard);
}
.pad-matrix[data-live="true"] {
  color: var(--pad-lit);
}

/* Corps : touches à gauche, ombrages à droite, séparés par des rainures */
.pad-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 3.25rem;
  background: linear-gradient(var(--pad-groove) 0 1px, var(--pad-ridge) 1px 2px) top / 100% 2px no-repeat;
}
.pad-keys {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
}
.pad-keys::before {
  content: "";
  position: absolute;
  inset: 50% 0.75rem auto;
  height: 2px;
  background: linear-gradient(var(--pad-groove) 0 1px, var(--pad-ridge) 1px 2px);
}
.pad-shades {
  position: relative;
  display: grid;
  grid-template-rows: 2.75rem minmax(0, 1fr) 2.75rem;
  justify-items: center;
}
.pad-shades::before {
  content: "";
  position: absolute;
  inset: 0.75rem auto 0.75rem 0;
  width: 2px;
  background: linear-gradient(90deg, var(--pad-groove) 0 1px, var(--pad-ridge) 1px 2px);
}

/* Touches gravées : s'éclairent d'ambre quand leur fonction est active */
.pad-key,
.pad-arrow {
  position: relative;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.5rem;
  overflow: hidden;
  border-radius: 0.75rem;
  color: var(--pad-ink);
  font-size: 0.8125rem;
  letter-spacing: 0.01em;
  text-shadow: 0 1px 0 var(--pad-ridge);
  cursor: pointer;
  transition:
    color 0.25s var(--ease-standard),
    text-shadow 0.25s var(--ease-standard);
}
.pad-key svg,
.pad-arrow svg {
  width: 1.625rem;
  height: 1.625rem;
  filter: drop-shadow(0 0.75px 0 var(--pad-ridge)) drop-shadow(0 -0.5px 0.25px rgb(12 21 36 / 0.32));
  transition: filter 0.25s var(--ease-standard);
}
.glass-pad:hover :is(.pad-key, .pad-arrow),
.glass-pad:focus-within :is(.pad-key, .pad-arrow) {
  color: var(--pad-ink-near);
}
.glass-pad .pad-key[aria-pressed="true"],
.glass-pad .pad-arrow:active {
  color: var(--pad-lit);
  text-shadow:
    0 0 9px var(--pad-glow),
    0 1px 0 var(--pad-ridge);
}
.pad-key[aria-pressed="true"] svg,
.pad-arrow:active svg {
  filter: drop-shadow(0 0 5px var(--pad-glow)) drop-shadow(0 0 1.5px var(--pad-glow));
}
.pad-key::before,
.pad-key::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
}
.pad-key::before {
  background: radial-gradient(circle closest-side at 50% 42%, rgb(243 183 99 / 0.34), transparent);
  transition: opacity 0.25s var(--ease-standard);
}
.pad-key[aria-pressed="true"]::before {
  opacity: 1;
}
.pad-key::after {
  background: radial-gradient(circle closest-side at 50% 45%, rgb(243 183 99 / 0.55), transparent);
}
.pad-key:focus-visible,
.pad-arrow:focus-visible {
  outline: 2px solid var(--pad-ink-near);
  outline-offset: -3px;
}
@media (prefers-reduced-motion: no-preference) {
  .pad-key.pulse::after {
    animation: pad-bloom 0.48s var(--ease-standard);
  }
}
@keyframes pad-bloom {
  from {
    opacity: 1;
    transform: scale(0.6);
  }
  to {
    opacity: 0;
    transform: scale(1.3);
  }
}

/* Ombrages : flèches et curseur vertical */
.pad-arrow {
  width: 100%;
  touch-action: none;
}
.pad-track {
  position: relative;
  width: 2.75rem;
  cursor: ns-resize;
  touch-action: none;
}
.pad-track:focus-visible {
  outline: none;
}
.pad-track:focus-visible .pad-thumb {
  outline: 2px solid var(--pad-ink-near);
  outline-offset: 2px;
}
.pad-rail {
  position: absolute;
  inset: 0.625rem auto 0.625rem 50%;
  width: 6px;
  margin-left: -3px;
  border-radius: 3px;
  background: rgb(12 21 36 / 0.07);
  box-shadow:
    inset 0 1px 2px rgb(12 21 36 / 0.3),
    0 1px 0 var(--pad-ridge);
}
.pad-level {
  position: absolute;
  inset: 0 0 auto;
  border-radius: 3px;
  background: linear-gradient(var(--color-glow), #e6a23f);
  box-shadow: 0 0 6px rgb(243 183 99 / 0.7);
}
.pad-thumb {
  position: absolute;
  left: 50%;
  width: 1.25rem;
  height: 1.25rem;
  margin: -0.625rem 0 0 -0.625rem;
  border: 1px solid #c3cad3;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0, #eceff3 72%);
  box-shadow:
    inset 0 1px #fff,
    0 1px 2px rgb(12 21 36 / 0.3),
    0 3px 6px rgb(12 21 36 / 0.14);
}
.glass-pad[data-smooth="true"] .pad-level {
  transition: height 0.5s var(--ease-standard);
}
.glass-pad[data-smooth="true"] .pad-thumb {
  transition: top 0.5s var(--ease-standard);
}
</style>
