<script setup lang="ts">
import { ref } from "vue";
import filmPoster from "@/assets/img/loxone-film.jpg?w=640;1280&picture";
import CentralUnitFigure from "@/components/loxone/CentralUnitFigure.vue";
import YouTubeFacade from "@/components/loxone/YouTubeFacade.vue";
import { loxone } from "@/content/loxone";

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
      <div class="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-(--gap)">
        <div class="lg:col-span-5">
          <div v-reveal class="grid content-start gap-5">
            <p class="eyebrow">{{ loxone.head.eyebrow }}</p>
            <h2 id="loxone-title" class="max-w-[18ch] text-section">{{ loxone.head.title }}</h2>
            <p class="max-w-[46ch] text-lead text-ink-2">{{ loxone.head.lead }}</p>
          </div>

          <h3 class="mt-10 text-sm font-normal tracking-normal text-muted">{{ loxone.stepsTitle }}</h3>
          <ol class="mt-3 grid">
            <li
              v-for="(s, i) in loxone.steps"
              :key="s.title"
              class="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 border-t border-rule py-3"
            >
              <span class="text-muted tabular-nums" aria-hidden="true">{{ i + 1 }}</span>
              <span class="grid gap-0.5">
                <span class="text-sm text-muted">{{ s.place }}</span>
                <strong class="font-medium">{{ s.title }}</strong>
                <span class="text-ink-2">{{ s.text }}</span>
              </span>
            </li>
          </ol>
        </div>

        <figure v-reveal class="grid gap-4 lg:col-span-6 lg:col-start-7">
          <CentralUnitFigure />
          <figcaption class="grid gap-1">
            <b class="text-xl font-medium">{{ loxone.figure.title }}</b>
            <span class="text-sm text-muted">{{ loxone.figure.text }}</span>
          </figcaption>
        </figure>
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
