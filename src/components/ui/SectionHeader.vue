<script setup lang="ts">
/** En-tête de section : surtitre et titre à gauche, chapeau à droite, alignés sur la dernière ligne (empilés sur mobile). */
defineProps<{ eyebrow?: string; title: string; lead?: string; id?: string }>();
</script>

<template>
  <div v-reveal class="mb-10 grid content-start gap-5 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-(--gap)">
    <div class="lg:col-span-7">
      <p v-if="eyebrow" class="eyebrow mb-4">{{ eyebrow }}</p>
      <h2 :id="id" class="max-w-[18ch] text-section">{{ title }}</h2>
    </div>
    <p v-if="lead" class="max-w-[46ch] text-lead text-ink-2 lg:col-span-5 lg:col-start-8">{{ lead }}</p>
  </div>
</template>
