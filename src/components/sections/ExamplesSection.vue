<script setup lang="ts">
import AppPicture from "@/components/ui/AppPicture.vue";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { exampleTag, examples, examplesHead, galleryLabel, ownProject } from "@/content/examples";
</script>

<template>
  <section id="projets" class="bg-base-200 band-pad" aria-labelledby="projets-title">
    <div class="wrap">
      <SectionHeader
        id="projets-title"
        :eyebrow="examplesHead.eyebrow"
        :title="examplesHead.title"
        :lead="examplesHead.lead"
      />

      <!-- Mobile : rangée à faire défiler (focusable pour le clavier). Grand écran : quatre colonnes. -->
      <ul
        class="max-lg:swipe lg:grid lg:grid-cols-4 lg:gap-(--gap)"
        role="list"
        :aria-label="galleryLabel"
        tabindex="0"
      >
        <li v-for="e in examples" :key="e.title" class="grid content-start gap-4 max-lg:swipe-card">
          <div class="relative">
            <AppPicture
              :picture="e.image"
              :alt="e.alt"
              sizes="(min-width: 64rem) 22vw, min(82vw, 22rem)"
              img-class="aspect-4/5 w-full rounded-box bg-base-300 object-cover"
            />
            <span
              class="absolute top-3 left-3 rounded-full bg-base-100/90 px-2.5 py-1 text-xs font-medium backdrop-blur"
            >
              {{ exampleTag }}
            </span>
          </div>
          <div class="grid gap-1.5">
            <p class="text-sm text-muted">{{ e.category }}</p>
            <h3 class="text-title">{{ e.title }}</h3>
            <p class="text-ink-2">{{ e.text }}</p>
          </div>
        </li>

        <li
          class="grid content-between gap-8 rounded-box bg-night p-6 text-on-night max-lg:swipe-card lg:aspect-4/5 lg:self-start"
        >
          <div class="grid gap-3">
            <p class="text-sm text-on-night-2">{{ ownProject.category }}</p>
            <h3 class="text-display-s">{{ ownProject.title }}</h3>
            <p class="text-on-night-2">{{ ownProject.text }}</p>
          </div>
          <RouterLink
            :to="ownProject.action.to"
            class="btn justify-self-start border-glow bg-glow text-amber-ink hover:bg-glow/90"
          >
            {{ ownProject.action.label }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>
