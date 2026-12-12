<script setup lang="ts">
import retourPoster from "@/assets/img/retour-poster.jpg?w=640;1280&picture";
import retourVideo from "@/assets/video/retour.mp4";
import AmbientVideo from "@/components/ui/AmbientVideo.vue";
import { statement } from "@/content/loxone";
import { cta } from "@/content/site";
</script>

<template>
  <section class="relative isolate overflow-hidden bg-night text-on-night" aria-labelledby="statement-title">
    <AmbientVideo
      :src="retourVideo"
      :poster="retourPoster"
      :alt="statement.video.alt"
      :labels="statement.video"
      control-class="right-(--gutter) top-6"
    />
    <!-- Voile : la phrase à gauche reste lisible, la lampe reste visible à droite -->
    <div
      class="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/70 to-night/30 lg:bg-linear-to-r lg:from-night/90 lg:via-night/55 lg:to-night/20"
      aria-hidden="true"
    />

    <div class="wrap grid min-h-[76svh] items-end gap-12 py-24 lg:grid-cols-12 lg:items-center lg:gap-(--gap)">
      <div class="grid justify-items-start gap-8 lg:col-span-6">
        <h2 id="statement-title" class="text-display font-light tracking-[-0.035em]">
          <span v-for="line in statement.lines" :key="line" class="block">{{ line }}</span>
        </h2>
        <p class="max-w-[36ch] text-lead text-on-night-2">{{ statement.lead }}</p>
        <RouterLink :to="cta.to" class="btn border-glow bg-glow px-6 text-amber-ink btn-lg hover:bg-glow/90">
          {{ cta.label }}
        </RouterLink>
      </div>

      <!-- Ce que le bâtiment a fait seul : verre fumé, une ligne par action -->
      <div
        v-reveal="150"
        class="rounded-box border border-rule-night bg-night/55 p-6 backdrop-blur-md sm:p-8 lg:col-span-5 lg:col-start-8"
      >
        <h3 class="flex items-center gap-3 text-sm font-medium tracking-normal text-on-night-2">
          <span class="size-2 rounded-full bg-glow shadow-[0_0_10px_var(--color-glow)]" aria-hidden="true" />
          {{ statement.timelineTitle }}
        </h3>
        <ol class="mt-5 grid">
          <li
            v-for="step in statement.timeline"
            :key="step.time"
            class="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 border-t border-rule-night py-3.5 first:border-t-0 first:pt-0"
          >
            <time class="text-glow tabular-nums">{{ step.time }}</time>
            <span class="grid gap-0.5">
              <span class="text-xs tracking-[0.08em] text-on-night-2 uppercase">{{ step.domain }}</span>
              <span>{{ step.text }}</span>
            </span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
