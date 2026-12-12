<script setup lang="ts">
/**
 * En-tête de section : surtitre et titre à gauche, chapeau à droite, alignés sur la dernière ligne (empilés sur mobile).
 * `night` : couleurs pour une section sur fond nuit.
 */
defineProps<{ eyebrow?: string; title: string; lead?: string; id?: string; night?: boolean }>();
</script>

<template>
  <div v-reveal class="mb-10 grid content-start gap-5 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-(--gap)">
    <div class="lg:col-span-7">
      <p v-if="eyebrow" class="eyebrow mb-4" :class="{ 'text-on-night-2!': night }">{{ eyebrow }}</p>
      <h2 :id="id" class="max-w-[18ch] text-section">{{ title }}</h2>
    </div>
    <p
      v-if="lead"
      class="max-w-[46ch] text-lead lg:col-span-5 lg:col-start-8"
      :class="night ? 'text-on-night-2' : 'text-ink-2'"
    >
      {{ lead }}
    </p>
  </div>
</template>
