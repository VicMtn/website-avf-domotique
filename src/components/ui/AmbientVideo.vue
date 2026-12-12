<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import type { Picture } from "vite-imagetools";
import AppPicture from "@/components/ui/AppPicture.vue";

/**
 * Vidéo d'ambiance plein cadre, muette et en boucle, posée sur une image fixe.
 * - L'image fixe est rendue au pré-rendu : elle s'affiche sans script et sert d'image principale (LCP).
 * - La vidéo n'est chargée qu'une fois la page chargée et le navigateur au calme, et jamais si le visiteur
 *   demande moins d'animations ou économise ses données.
 * - Un bouton permet de la mettre en pause (WCAG 2.2.2) ; elle s'arrête aussi hors de l'écran.
 */
const props = withDefaults(
  defineProps<{
    src: string;
    poster: Picture;
    alt: string;
    labels: { play: string; pause: string };
    eager?: boolean;
    /** Classes de positionnement du bouton lecture / pause */
    controlClass?: string;
  }>(),
  { eager: false, controlClass: "right-(--gutter) bottom-6" },
);

const video = useTemplateRef<HTMLVideoElement>("video");
const enabled = ref(false);
const playing = ref(false);
/** Mis en pause par le visiteur : on ne relance pas automatiquement */
const userPaused = ref(false);
let observer: IntersectionObserver | undefined;

function play() {
  video.value?.play().catch(() => (playing.value = false));
}

function toggle() {
  if (!video.value) return;
  userPaused.value = !video.value.paused;
  if (video.value.paused) play();
  else video.value.pause();
}

/** Attend la fin du chargement de la page puis un moment calme : la vidéo ne concurrence rien d'important */
function whenIdle(run: () => void) {
  const idle = () =>
    "requestIdleCallback" in window ? window.requestIdleCallback(run, { timeout: 3000 }) : setTimeout(run, 1500);
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}

onMounted(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (reduce || saveData) return;

  whenIdle(() => {
    enabled.value = true;
    observer = new IntersectionObserver(([entry]) => {
      if (!video.value) return;
      if (entry?.isIntersecting && !userPaused.value) play();
      else video.value.pause();
    });
    // La balise <video> existe au rendu suivant
    requestAnimationFrame(() => video.value && observer?.observe(video.value));
  });
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div class="absolute inset-0 -z-10 bg-night">
    <AppPicture
      :picture="props.poster"
      :alt="alt"
      sizes="100vw"
      :eager="eager"
      img-class="absolute inset-0 size-full object-cover"
    />
    <video
      v-if="enabled"
      ref="video"
      class="absolute inset-0 size-full object-cover transition-opacity duration-1000"
      :class="playing ? 'opacity-100' : 'opacity-0'"
      :src="src"
      muted
      loop
      playsinline
      preload="metadata"
      aria-hidden="true"
      tabindex="-1"
      @playing="playing = true"
      @pause="playing = false"
    />
  </div>
  <button
    v-if="enabled"
    type="button"
    class="btn absolute z-10 btn-circle border-rule-night bg-night/60 text-on-night backdrop-blur btn-sm hover:bg-night"
    :class="controlClass"
    :aria-label="playing ? labels.pause : labels.play"
    @click="toggle"
  >
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path v-if="playing" d="M4 2h3v12H4zM9 2h3v12H9z" />
      <path v-else d="M4 2l10 6-10 6z" />
    </svg>
  </button>
</template>
