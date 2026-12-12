<script setup lang="ts">
import { ref } from "vue";
import type { Picture } from "vite-imagetools";
import AppPicture from "@/components/ui/AppPicture.vue";

/**
 * Film YouTube en façade : rien n'est chargé depuis YouTube avant le clic.
 * L'aperçu est hébergé sur le site ; au clic, le lecteur youtube-nocookie remplace l'aperçu.
 * Sans JavaScript, le lien ouvre la vidéo sur YouTube.
 */
const props = defineProps<{ id: string; poster: Picture; caption: string; play: string; title: string }>();

const playing = ref(false);
const watchUrl = `https://www.youtube.com/watch?v=${props.id}`;
const embedUrl = `https://www.youtube-nocookie.com/embed/${props.id}?autoplay=1&rel=0&modestbranding=1`;

function start(e: MouseEvent) {
  // Ctrl/Cmd-clic : laisser ouvrir YouTube dans un nouvel onglet
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  playing.value = true;
}
</script>

<template>
  <div class="relative aspect-video overflow-hidden rounded-box bg-night text-on-night">
    <iframe
      v-if="playing"
      class="absolute inset-0 size-full"
      :src="embedUrl"
      :title="title"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin"
      allowfullscreen
    />
    <a
      v-else
      class="group absolute inset-0 flex items-end focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-on-night"
      :href="watchUrl"
      target="_blank"
      rel="noopener"
      @click="start"
    >
      <AppPicture
        :picture="poster"
        alt=""
        sizes="(min-width: 64rem) 60vw, 100vw"
        img-class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-(--ease-standard) group-hover:scale-[1.02]"
      />
      <span class="absolute inset-0 bg-linear-to-t from-night/70 to-transparent to-40%" aria-hidden="true" />
      <span class="relative flex w-full items-center gap-4 p-5 sm:gap-5 sm:p-8">
        <span
          class="grid size-14 flex-none place-items-center rounded-full bg-on-night text-night transition-transform duration-300 group-hover:scale-105 sm:size-16"
          aria-hidden="true"
        >
          <svg viewBox="0 0 12 12" class="ml-0.5 size-4 fill-current"><path d="M2 1l9 5-9 5z" /></svg>
        </span>
        <!-- L'aperçu porte déjà le titre du film : la légende reste pour les lecteurs d'écran -->
        <span class="rounded-full bg-night/75 px-3 py-1 font-medium backdrop-blur"
          >{{ play }}<span class="sr-only"> : {{ caption }}</span></span
        >
      </span>
    </a>
  </div>
</template>
