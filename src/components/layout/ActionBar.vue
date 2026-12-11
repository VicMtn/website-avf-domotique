<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { cta } from "@/content/site";
import { usePageScroll } from "@/composables/usePageScroll";

/** Bouton de réservation fixé en bas de l'écran, sur mobile : après le haut de page, avant le contact */
const route = useRoute();
const { overHero, reachedContact } = usePageScroll();
const visible = computed(() => route.name === "home" && !overHero.value && !reachedContact.value);
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-base-100/90 px-(--gutter) pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 ease-(--ease-standard) lg:hidden"
    :class="visible ? 'translate-y-0' : 'translate-y-full'"
    :inert="!visible"
  >
    <RouterLink :to="cta.to" class="btn w-full btn-primary">{{ cta.label }}</RouterLink>
  </div>
</template>
