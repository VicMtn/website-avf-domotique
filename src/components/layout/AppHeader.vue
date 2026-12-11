<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
import { useRoute } from "vue-router";
import AppLogo from "@/components/ui/AppLogo.vue";
import { cta, nav, site } from "@/content/site";
import { useActiveSection } from "@/composables/useActiveSection";
import { usePageScroll } from "@/composables/usePageScroll";

const open = ref(false);
const route = useRoute();
const { overHero } = usePageScroll();
const menu = useTemplateRef<HTMLElement>("menu");

/** Trois états : transparent sur le haut de page sombre, nuit avec le menu ouvert, clair ailleurs */
const tone = computed(() => (open.value ? "menu" : overHero.value ? "hero" : "solid"));

// Section visible : seulement sur l'accueil, où se trouvent les ancres
const sectionIds = computed(() => (route.name === "home" ? nav.map((n) => n.to.split("#")[1]!) : []));
const { active, refresh } = useActiveSection(sectionIds);
watch(sectionIds, () => nextTick(refresh));
const isActive = (to: string) => active.value !== null && to.endsWith(`#${active.value}`);

// Menu mobile : page figée derrière, Échap pour fermer, focus sur le premier lien
const onKey = (e: KeyboardEvent) => e.key === "Escape" && (open.value = false);
watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) {
    window.addEventListener("keydown", onKey);
    await nextTick();
    menu.value?.querySelector("a")?.focus();
  } else {
    window.removeEventListener("keydown", onKey);
  }
});
watch(
  () => route.fullPath,
  () => (open.value = false),
);
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-[background-color,color,border-color] duration-300"
    :class="{
      'border-transparent bg-transparent text-on-night': tone === 'hero',
      'border-transparent bg-night text-on-night': tone === 'menu',
      'border-rule bg-base-100/85 text-base-content backdrop-blur-xl': tone === 'solid',
    }"
  >
    <nav class="wrap flex h-(--nav-h) items-center justify-between gap-6" aria-label="Navigation principale">
      <AppLogo />

      <ul class="hidden items-center gap-8 lg:flex">
        <li v-for="item in nav" :key="item.to">
          <RouterLink :to="item.to" class="nav-link text-sm" :aria-current="isActive(item.to) ? 'true' : undefined">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="flex items-center gap-2">
        <RouterLink
          :to="cta.to"
          class="btn hidden px-4 btn-sm sm:inline-flex"
          :class="tone === 'solid' ? 'btn-primary' : 'border-glow bg-glow text-amber-ink hover:bg-glow/90'"
        >
          {{ cta.short }}
        </RouterLink>
        <button
          type="button"
          class="btn btn-square btn-ghost text-current btn-sm hover:bg-current/10 lg:hidden"
          :aria-expanded="open"
          aria-controls="menu-mobile"
          :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="open = !open"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path v-if="!open" d="M4 8h16M4 16h16" />
            <path v-else d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </nav>
  </header>

  <!-- Menu mobile plein écran, sous l'en-tête -->
  <Transition
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
    enter-active-class="transition-opacity duration-300"
    leave-active-class="transition-opacity duration-200"
  >
    <div
      v-show="open"
      id="menu-mobile"
      ref="menu"
      class="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-night pt-(--nav-h) text-on-night lg:hidden"
    >
      <ul class="wrap flex flex-1 flex-col justify-center gap-1 py-10">
        <li v-for="item in nav" :key="item.to">
          <RouterLink
            :to="item.to"
            class="block py-2 text-display-s font-light tracking-tight transition-colors hover:text-glow aria-[current=true]:text-glow"
            :aria-current="isActive(item.to) ? 'true' : undefined"
          >
            {{ item.label }}
          </RouterLink>
        </li>
        <li class="pt-8">
          <RouterLink :to="cta.to" class="btn w-full border-glow bg-glow text-amber-ink sm:w-auto sm:px-8">
            {{ cta.label }}
          </RouterLink>
        </li>
      </ul>
      <div
        class="wrap border-t border-rule-night py-6 text-sm text-on-night-2 max-lg:pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <a :href="`mailto:${site.email}`" class="nav-link">{{ site.email }}</a>
        <span class="mx-2" aria-hidden="true">·</span>
        {{ site.address.zip }} {{ site.address.city }} ({{ site.address.canton }})
      </div>
    </div>
  </Transition>
</template>
