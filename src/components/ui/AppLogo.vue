<script setup lang="ts">
import { site } from "@/content/site";
</script>

<template>
  <!-- Couleur héritée (currentColor) : encre sur fond clair, blanc sur fond nuit -->
  <RouterLink
    to="/"
    class="inline-flex items-center gap-3 transition-opacity hover:opacity-70"
    :aria-label="`${site.name}, accueil`"
  >
    <svg class="h-[22px] w-auto fill-current" viewBox="0 0 1125 278" aria-hidden="true">
      <path d="M0 278L262 0L500 278H415L262 92L85 278Z" />
      <path d="M375 0H445L607 212L760 0H1125L1090 52H803L645 278H585Z" />
      <path d="M810 278V152q0-25 25-25H1042L1010 177H875V278Z" />
      <path d="M221 198h35v35h-35zM268 198h35v35h-35zM221 243h35v35h-35zM268 243h35v35h-35z" />
    </svg>
    <span class="border-l border-current pl-3 text-sm leading-[22px] font-medium max-[30rem]:hidden">Domotique</span>
  </RouterLink>
</template>
