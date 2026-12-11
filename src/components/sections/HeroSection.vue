<script setup lang="ts">
import heroPoster from "@/assets/img/hero-poster.jpg?w=640;1280&picture";
import heroVideo from "@/assets/video/hero.mp4";
import AmbientVideo from "@/components/ui/AmbientVideo.vue";
import { hero } from "@/content/hero";
import { cta } from "@/content/site";
</script>

<template>
  <section
    id="top"
    class="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-night text-on-night"
    aria-labelledby="hero-title"
  >
    <AmbientVideo :src="heroVideo" :poster="heroPoster" :alt="hero.video.alt" :labels="hero.video" eager />
    <!-- Voile de lisibilité : nuit en bas pour le texte, en haut pour l'en-tête -->
    <div
      class="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/55 to-night/10 lg:bg-linear-to-tr lg:via-night/40 lg:to-transparent"
      aria-hidden="true"
    />
    <div class="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-night/70 to-transparent" aria-hidden="true" />

    <div class="wrap pt-[calc(var(--nav-h)+4rem)] pb-[calc(var(--section-s)+1rem)]">
      <h1 id="hero-title" class="max-w-5xl text-display">
        <!-- Une ligne par bloc sur grand écran ; l'espace de tête garde les mots séparés sur mobile -->
        <span v-for="(line, i) in hero.titleLines" :key="line" class="lg:block">{{ i ? ` ${line}` : line }}</span>
      </h1>
      <p class="mt-6 max-w-2xl text-lead text-on-night-2">{{ hero.lead }}</p>
      <div class="mt-10 flex flex-wrap items-center gap-3">
        <RouterLink :to="cta.to" class="btn border-glow bg-glow px-6 text-amber-ink btn-lg hover:bg-glow/90">
          {{ cta.label }}
        </RouterLink>
        <RouterLink
          :to="hero.secondaryAction.to"
          class="btn border-on-night-2 bg-transparent px-6 text-on-night btn-lg hover:bg-on-night hover:text-night"
        >
          {{ hero.secondaryAction.label }}
        </RouterLink>
      </div>
      <p class="mt-5 text-sm text-on-night-2">{{ hero.reassurance }}</p>
    </div>
  </section>
</template>
