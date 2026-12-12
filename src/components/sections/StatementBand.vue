<script setup lang="ts">
import retourPoster from "@/assets/img/retour-poster.jpg?w=640;1280&picture";
import retourVideo from "@/assets/video/retour.mp4";
import AmbientVideo from "@/components/ui/AmbientVideo.vue";
import { statement } from "@/content/loxone";
import { cta } from "@/content/site";
</script>

<template>
  <section
    class="relative isolate flex min-h-[76svh] items-end overflow-hidden bg-night text-on-night"
    :aria-label="statement.label"
  >
    <AmbientVideo :src="retourVideo" :poster="retourPoster" :alt="statement.video.alt" :labels="statement.video" />
    <div class="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/50 to-night/10" aria-hidden="true" />

    <div class="wrap grid justify-items-start gap-10 py-24">
      <p class="text-display font-light tracking-[-0.035em]">
        <span v-for="line in statement.lines" :key="line" class="block">{{ line }}</span>
      </p>
      <RouterLink :to="cta.to" class="btn border-glow bg-glow px-6 text-amber-ink btn-lg hover:bg-glow/90">
        {{ cta.label }}
      </RouterLink>
    </div>
  </section>
</template>
