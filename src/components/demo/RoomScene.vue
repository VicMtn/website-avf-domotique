<script setup lang="ts">
import { computed } from "vue";
import { demo, type Sound } from "@/content/demo";

/**
 * Séjour dessiné au trait (viewBox 640×400) : baie vitrée et ombrages, spots, télé,
 * barre de son, haut-parleurs et canapé. Il suit l'état transmis par la section.
 */
const props = defineProps<{
  /** Intensité de 0 à 100 */
  light: number;
  shade: number;
  smooth: boolean;
  sound: Sound;
  tv: boolean;
  film: boolean;
  /** Heure du mode Auto, pour placer le soleil ; null : soleil fixe */
  hour: number | null;
}>();

/** Hauteur de course des ombrages dans la baie */
const SHADE_TRAVEL = 252;
const slats = Array.from({ length: 22 }, (_, i) => 80 + i * 12);
const spots = [336, 454, 572];
const speakers = [380, 570];
/** Faisceaux des spots : invisibles éteints, de plus en plus nets avec l'intensité */
const beams = computed(() => (props.light === 0 ? 0 : 0.3 + (0.7 * props.light) / 100));
const waves = [
  "M373 252q-6 10 0 20",
  "M364 246q-10 16 0 32",
  "M355 240q-14 22 0 44",
  "M603 252q6 10 0 20",
  "M612 246q10 16 0 32",
  "M621 240q14 22 0 44",
];
const fronts = (
  [
    [56, 22],
    [100, 44],
    [132, 62],
  ] as const
).map(([rx, ry]) => `M${488 - rx} 250A${rx} ${ry} 0 0 0 ${488 + rx} 250`);

/** Course du soleil de 6 h à 20 h ; la lune le remplace la nuit */
const sun = computed(() => {
  if (props.hour === null) return { x: 232, y: 126, up: true };
  const t = (props.hour - 6) / 14;
  if (t < 0 || t > 1) return { x: 250, y: 300, up: false };
  return { x: 62 + t * 206, y: 236 - Math.sin(Math.PI * t) * 150, up: true };
});
const playing = computed(() => props.sound !== "off");
</script>

<template>
  <svg
    viewBox="0 0 640 400"
    class="block size-full"
    fill="none"
    stroke="currentColor"
    stroke-width="1.25"
    stroke-linecap="round"
    stroke-linejoin="round"
    role="img"
    :aria-label="demo.sceneLabel"
  >
    <defs>
      <clipPath id="room-bay"><rect x="36" y="68" width="256" height="264" /></clipPath>
      <filter id="room-halo" x="-30%" y="-40%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>

    <g class="room-depth" :data-film="film">
      <!-- Faisceaux des spots -->
      <g class="transition-opacity duration-300 ease-(--ease-standard)" :style="{ opacity: beams }" stroke="none">
        <path
          v-for="x in spots"
          :key="x"
          class="fill-glow/20"
          :d="`M${x - 5} 38L${x - 58} 332H${x + 58}L${x + 5} 38z`"
        />
      </g>
      <path d="M0 36h640M0 332h640" />
      <path v-for="x in spots" :key="x" :d="`M${x - 7} 36v4h14v-4`" />

      <!-- Baie vitrée : ciel, soleil ou lune, collines, puis ombrages -->
      <rect x="36" y="68" width="256" height="264" class="fill-base-100/60" stroke="none" />
      <g clip-path="url(#room-bay)">
        <g class="stroke-rule">
          <circle
            r="15"
            class="transition-[transform,opacity] duration-1000 ease-(--ease-standard)"
            :class="sun.up ? 'opacity-100' : 'opacity-0'"
            :style="{ transform: `translate(${sun.x.toFixed(1)}px, ${sun.y.toFixed(1)}px)` }"
          />
          <path
            d="M236 111A14 14 0 1 0 247 131 11 11 0 0 1 236 111z"
            class="transition-opacity duration-700 ease-(--ease-standard)"
            :class="sun.up ? 'opacity-0' : 'opacity-100'"
          />
          <path d="M36 268C96 236 168 258 292 224M36 300C120 280 200 292 292 270" />
        </g>
        <g
          :class="smooth ? 'transition-transform duration-500 ease-(--ease-standard)' : ''"
          :style="{ transform: `translateY(${((shade - 100) * SHADE_TRAVEL) / 100}px)` }"
        >
          <rect x="36" y="68" width="256" height="264" class="fill-base-100/85" stroke="none" />
          <path v-for="y in slats" :key="y" class="stroke-field" :d="`M36 ${y}h256`" />
          <path d="M36 330.5h256" stroke-width="2.5" />
        </g>
      </g>
      <path d="M121.5 68v264M206.5 68v264" class="stroke-rule" />
      <rect x="36" y="68" width="256" height="264" />
      <rect x="30" y="58" width="268" height="10" rx="2" class="fill-base-100" />

      <!-- Capteur au plafond et pavé au mur -->
      <path d="M154 36a10 6 0 0 0 20 0" class="fill-base-100 stroke-amber-deep" />
      <rect x="318" y="176" width="18" height="18" rx="3.5" class="fill-base-100 stroke-amber-deep" />
      <path d="M323.5 182h.01M330.5 182h.01M323.5 188h.01M330.5 188h.01" class="stroke-amber-deep" stroke-width="2" />

      <!-- Télé, avec halo en mode cinéma -->
      <rect
        x="376"
        y="100"
        width="224"
        height="136"
        rx="24"
        stroke="none"
        filter="url(#room-halo)"
        class="fill-glow transition-opacity duration-700 ease-(--ease-standard)"
        :class="film ? 'opacity-70' : 'opacity-0'"
      />
      <rect x="388" y="112" width="200" height="112" rx="4" class="fill-base-100" />
      <rect
        x="394"
        y="118"
        width="188"
        height="100"
        rx="1.5"
        class="transition-[fill] duration-300 ease-(--ease-standard)"
        :class="tv ? 'fill-night' : 'fill-base-200'"
      />
      <path d="M404 140l22-16" class="stroke-rule transition-opacity duration-300" :class="tv ? 'opacity-0' : ''" />
      <g
        class="stroke-on-night-2 transition-opacity duration-300 ease-(--ease-standard)"
        :class="tv ? 'opacity-100' : 'opacity-0'"
      >
        <circle cx="540" cy="146" r="9" class="stroke-glow" />
        <path d="M394 200c40-26 70-8 100-24s52-6 88-22M394 210c50-14 96-2 188-20" />
      </g>

      <!-- Meuble, haut-parleurs, barre de son -->
      <rect x="372" y="286" width="232" height="36" rx="3" class="fill-base-100" />
      <path d="M449.5 286v36M526.5 286v36" class="stroke-rule" />
      <path d="M386 322v10M590 322v10" />
      <g v-for="x in speakers" :key="x">
        <rect :x="x" y="238" width="26" height="48" rx="3" class="fill-base-100" />
        <circle :cx="x + 13" cy="250" r="3" />
        <circle :cx="x + 13" cy="269" r="7" />
      </g>
      <rect
        x="428"
        y="234"
        width="120"
        height="12"
        rx="6"
        class="fill-base-100 transition-[stroke] duration-300 ease-(--ease-standard)"
        :class="film ? 'stroke-amber-deep' : ''"
      />
      <path
        d="M444 240h20M512 240h20"
        class="transition-[stroke] duration-300 ease-(--ease-standard)"
        :class="film ? 'stroke-amber-deep' : 'stroke-rule'"
      />

      <!-- Ondes : musique par les haut-parleurs, son du film par la barre -->
      <g
        class="stroke-amber-deep transition-opacity duration-300 ease-(--ease-standard)"
        :class="playing ? 'opacity-100' : 'opacity-0'"
      >
        <path
          v-for="(d, i) in waves"
          :key="d"
          :class="{ 'sound-wave': playing }"
          :style="{ animationDelay: `${(i % 3) * 180}ms` }"
          :d="d"
        />
      </g>
      <g
        class="stroke-amber-deep transition-opacity duration-500 ease-(--ease-standard)"
        :class="film ? 'opacity-100' : 'opacity-0'"
        stroke-width="1.5"
      >
        <path
          v-for="(d, i) in fronts"
          :key="d"
          :class="{ 'sound-front': film }"
          :style="{ animationDelay: `${i * 420}ms` }"
          :d="d"
        />
      </g>
    </g>

    <!-- Canapé au premier plan : il avance un peu plus en mode cinéma -->
    <g class="room-depth room-front" :data-film="film">
      <g class="fill-base-100">
        <rect x="300" y="286" width="46" height="26" rx="8" />
        <rect x="100" y="302" width="262" height="120" rx="16" />
        <rect x="78" y="318" width="40" height="110" rx="14" />
      </g>
      <path d="M231 302v98" class="stroke-rule" />
    </g>
  </svg>
</template>

<style scoped>
.room-depth {
  transform-box: view-box;
  transform-origin: 488px 168px;
}
@media (prefers-reduced-motion: no-preference) {
  .room-depth {
    transition: transform 0.9s var(--ease-standard);
  }
  .room-depth[data-film="true"] {
    transform: scale(1.035);
  }
  .room-front[data-film="true"] {
    transform: scale(1.1);
  }
  .sound-wave {
    animation: sound-wave 1.4s var(--ease-standard) infinite;
  }
  .sound-front {
    transform-box: view-box;
    transform-origin: 488px 246px;
    animation: sound-front 2.1s var(--ease-standard) infinite;
  }
}
@keyframes sound-wave {
  0%,
  100% {
    opacity: 0.25;
  }
  50% {
    opacity: 1;
  }
}
@keyframes sound-front {
  0% {
    opacity: 0;
    transform: scale(0.55);
  }
  25% {
    opacity: 0.9;
  }
  100% {
    opacity: 0;
    transform: scale(1.06);
  }
}
</style>
