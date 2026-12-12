<script setup lang="ts">
import { usePageMeta } from "@/composables/usePageMeta";

usePageMeta({ title: "Page introuvable", noindex: true });
</script>

<template>
  <section class="wrap section-pad text-center">
    <p class="eyebrow">Erreur 404</p>
    <h1 class="mx-auto mt-4 max-w-xl text-section">Cette pièce n'existe pas.</h1>
    <p class="mx-auto mt-5 max-w-md text-lead text-ink-2">La page demandée a été déplacée ou n'a jamais existé.</p>
    <RouterLink to="/" class="btn mt-10 px-6 btn-primary">Retour à l'accueil</RouterLink>
  </section>
</template>
