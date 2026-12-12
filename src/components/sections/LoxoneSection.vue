<script setup lang="ts">
import { ref } from "vue";
import filmPoster from "@/assets/img/loxone-film.jpg?w=640;1280&picture";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import YouTubeFacade from "@/components/loxone/YouTubeFacade.vue";
import { loxone } from "@/content/loxone";

/** Pictogrammes au trait (24 × 24) des appareils pilotables en plus des cinq piliers */
const extraIcons: Record<string, string> = {
  audio: "M4 10v4h4l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11",
  arrosage: "M12 3s-5 6-5 10a5 5 0 0 0 10 0c0-4-5-10-5-10zM10 14a2 2 0 0 0 2 2",
  piscine:
    "M3 17c2 0 2-1.5 4.5-1.5S10 17 12 17s2-1.5 4.5-1.5S19 17 21 17M3 20.5c2 0 2-1.5 4.5-1.5s2.5 1.5 4.5 1.5 2-1.5 4.5-1.5 2.5 1.5 4.5 1.5M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 8h8M8 11h8",
  sauna: "M4 20h16M6 20v-8h12v8M9 4c-1 1.5 1 2.5 0 4M12 4c-1 1.5 1 2.5 0 4M15 4c-1 1.5 1 2.5 0 4M9 16h6",
  ventilation:
    "M12 12a3 3 0 1 0 0-.01M12 9c0-3 1.5-5 4-5 0 3-2 5-4 5zM15 12c3 0 5 1.5 5 4-3 0-5-2-5-4zM12 15c0 3-1.5 5-4 5 0-3 2-5 4-5zM9 12c-3 0-5-1.5-5-4 3 0 5 2 5 4z",
  recharge: "M5 17h12a2 2 0 0 0 2-2v-3l-2-4H7l-2 4v3a2 2 0 0 0 0 2zM7 17v2M15 17v2M12 4l-2 4h3l-2 4",
  portail: "M3 21V8l9-5 9 5v13M7 21v-8h10v8M7 16h10M7 13h10",
  portier: "M7 3h10v18H7zM12 9a2 2 0 1 0 0-.01M10 15h4M10 18h4",
  exterieur: "M9 21h6M12 21V11M8 7h8l-1 4H9zM12 3v2M6 5l1 1M18 5l-1 1",
  pergola: "M3 8h18M5 8v13M19 8v13M3 5h18M8 8l-2 6M12 8v6M16 8l2 6",
  electromenager: "M6 3h12v18H6zM6 8h12M12 14a3 3 0 1 0 0-.01M9 5.5h.01M11.5 5.5h.01",
  comptage: "M4 18a8 8 0 1 1 16 0M12 18l4-6M8 14h.01M12 10h.01M16 14h.01",
};

/** Listes « apports » et « à savoir » : onglets sur mobile, côte à côte sur grand écran */
const tab = ref(loxone.lists[0]!.id);

function onTabKey(e: KeyboardEvent) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const i = loxone.lists.findIndex((l) => l.id === tab.value);
  const next = loxone.lists[(i + (e.key === "ArrowRight" ? 1 : -1) + loxone.lists.length) % loxone.lists.length]!;
  tab.value = next.id;
  document.getElementById(`tab-${next.id}`)?.focus();
}
</script>

<template>
  <section id="loxone" class="section-pad" aria-labelledby="loxone-title">
    <div class="wrap">
      <SectionHeader
        id="loxone-title"
        :eyebrow="loxone.head.eyebrow"
        :title="loxone.head.title"
        :lead="loxone.head.lead"
      />

      <!-- Comment ça marche : capteurs → Miniserver → le bâtiment agit -->
      <h3 class="text-sm font-normal tracking-normal text-muted">{{ loxone.stepsTitle }}</h3>
      <ol class="mt-3 grid gap-y-8 border-t border-base-content pt-8 md:grid-cols-3 md:gap-x-(--gap)">
        <li v-for="(s, i) in loxone.steps" :key="s.title" v-reveal="i * 100" class="grid content-start gap-2">
          <span class="text-sm text-muted"
            ><span class="tabular-nums">{{ i + 1 }}</span> · {{ s.place }}</span
          >
          <strong class="text-title font-normal">{{ s.title }}</strong>
          <span class="max-w-[38ch] text-ink-2">{{ s.text }}</span>
        </li>
      </ol>

      <!-- Les cinq piliers, et tout ce que le Miniserver sait piloter en plus -->
      <div class="mt-16 grid gap-10 rounded-box bg-base-200 p-6 sm:p-10 lg:mt-24 lg:grid-cols-12 lg:gap-(--gap)">
        <div class="grid content-start gap-4 lg:col-span-4">
          <h3 class="text-display-s">{{ loxone.scope.title }}</h3>
          <p class="text-ink-2">{{ loxone.scope.lead }}</p>
        </div>
        <div class="grid content-start gap-6 lg:col-span-8">
          <div class="grid gap-3">
            <p class="eyebrow">{{ loxone.scope.pillarsLabel }}</p>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="p in loxone.scope.pillars"
                :key="p"
                class="rounded-full bg-night px-4 py-2 text-sm font-medium text-on-night"
              >
                {{ p }}
              </li>
            </ul>
          </div>
          <div class="grid gap-3">
            <p class="eyebrow">{{ loxone.scope.moreLabel }}</p>
            <ul class="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <li
                v-for="m in loxone.scope.more"
                :key="m.id"
                class="flex items-center gap-3 rounded-field bg-base-100 px-3 py-3 text-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="size-5 flex-none text-amber-deep"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path :d="extraIcons[m.id]" />
                </svg>
                {{ m.label }}
              </li>
            </ul>
          </div>
          <p class="text-ink-2">{{ loxone.scope.outro }}</p>
        </div>
      </div>

      <div class="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:items-end lg:gap-(--gap)">
        <YouTubeFacade
          :id="loxone.film.id"
          v-reveal
          class="lg:col-span-8"
          :poster="filmPoster"
          :caption="loxone.film.caption"
          :play="loxone.film.play"
          :title="loxone.film.title"
        />
        <div class="grid gap-3 lg:col-span-4">
          <h3 class="text-title">{{ loxone.film.title }}</h3>
          <p class="text-ink-2">{{ loxone.film.text }}</p>
          <p class="text-sm text-muted">{{ loxone.film.meta }} {{ loxone.film.note }}</p>
        </div>
      </div>

      <!-- Onglets : mobile seulement -->
      <div class="mt-16 grid grid-cols-2 gap-x-(--gap) lg:hidden" role="tablist" @keydown="onTabKey">
        <button
          v-for="l in loxone.lists"
          :id="`tab-${l.id}`"
          :key="l.id"
          type="button"
          role="tab"
          class="min-h-12 border-t pt-3 pb-2 text-left leading-[1.2] transition-colors duration-300"
          :class="tab === l.id ? 'border-base-content text-base-content' : 'border-rule text-muted'"
          :aria-selected="tab === l.id"
          :aria-controls="`panel-${l.id}`"
          :tabindex="tab === l.id ? 0 : -1"
          @click="tab = l.id"
        >
          {{ l.title }}
        </button>
      </div>

      <div class="mt-4 grid gap-y-12 lg:mt-20 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)] lg:gap-x-(--gap) lg:gap-y-0">
        <div
          v-for="l in loxone.lists"
          :id="`panel-${l.id}`"
          :key="l.id"
          role="tabpanel"
          :aria-labelledby="`tab-${l.id}`"
          class="lg:row-span-4 lg:grid lg:grid-rows-subgrid"
          :class="{ 'max-lg:hidden': tab !== l.id }"
        >
          <h3 class="border-b border-base-content pb-5 text-title max-lg:sr-only">{{ l.title }}</h3>
          <ul class="lg:contents">
            <li v-for="item in l.items" :key="item.title" class="grid content-start gap-1 border-b border-rule py-5">
              <strong class="font-medium">{{ item.title }}</strong>
              <span class="text-ink-2">{{ item.text }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
