<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import AppPicture from "@/components/ui/AppPicture.vue";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { domains, domainsHead } from "@/content/domains";

/**
 * Grand écran : onglets en ligne, une grande image et son texte ; défilement automatique tant que
 * la section est visible et que le visiteur n'a rien choisi. Mobile : cartes à faire défiler au doigt.
 */
const ROTATE_MS = 8000;
const active = ref(0);
const stage = useTemplateRef<HTMLElement>("stage");
let auto = true;
let visible = false;
let timer: ReturnType<typeof setInterval> | undefined;
let observer: IntersectionObserver | undefined;
let wide: MediaQueryList | undefined;
let calm: MediaQueryList | undefined;

function schedule() {
  clearInterval(timer);
  if (auto && visible && wide?.matches && !calm?.matches) {
    timer = setInterval(() => (active.value = (active.value + 1) % domains.length), ROTATE_MS);
  }
}

/** Choix du visiteur : l'automatique s'arrête pour de bon */
function select(i: number) {
  auto = false;
  clearInterval(timer);
  active.value = i;
}
const preview = (i: number) => wide?.matches && select(i);

onMounted(() => {
  wide = window.matchMedia("(min-width: 64rem)");
  calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  wide.addEventListener("change", schedule);
  observer = new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting;
      schedule();
    },
    { threshold: 0.35 },
  );
  if (stage.value) observer.observe(stage.value);
});
onBeforeUnmount(() => {
  clearInterval(timer);
  observer?.disconnect();
  wide?.removeEventListener("change", schedule);
});

const counter = (i: number) => `${String(i + 1).padStart(2, "0")} / ${String(domains.length).padStart(2, "0")}`;
</script>

<template>
  <section id="solutions" class="section-pad" aria-labelledby="solutions-title">
    <div class="wrap">
      <SectionHeader
        id="solutions-title"
        :eyebrow="domainsHead.eyebrow"
        :title="domainsHead.title"
        :lead="domainsHead.lead"
      />

      <div ref="stage" class="relative max-lg:swipe lg:grid lg:grid-cols-5 lg:gap-(--gap)">
        <article v-for="(d, i) in domains" :key="d.title" class="max-lg:swipe-card lg:contents">
          <h3 class="lg:row-start-1" :style="{ gridColumnStart: i + 1 }">
            <button
              type="button"
              class="block min-h-12 w-full border-t pt-3 pb-2 text-left text-title tracking-[-0.02em] transition-colors duration-300 max-lg:pointer-events-none max-lg:border-base-content max-lg:text-base-content lg:cursor-pointer lg:hover:text-base-content"
              :class="i === active ? 'border-base-content text-base-content' : 'border-rule text-muted'"
              :aria-expanded="i === active"
              @click="select(i)"
              @mouseenter="preview(i)"
              @focus="preview(i)"
            >
              {{ d.title }}
            </button>
          </h3>
          <figure
            class="grid gap-5 pb-2 transition-[opacity,visibility] duration-500 ease-(--ease-standard) lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:grid-cols-12 lg:items-start lg:gap-(--gap)"
            :class="i === active ? '' : 'lg:invisible lg:opacity-0'"
          >
            <AppPicture
              :picture="d.image"
              :alt="d.alt"
              sizes="(min-width: 64rem) 58vw, min(82vw, 22rem)"
              img-class="aspect-4/3 w-full rounded-box bg-base-200 object-cover lg:col-span-8 lg:aspect-16/10"
            />
            <figcaption class="lg:col-span-4 lg:pt-2">
              <p class="max-w-[40ch] text-lead">{{ d.text }}</p>
            </figcaption>
          </figure>
        </article>
        <span class="absolute right-0 bottom-0 hidden text-sm text-muted tabular-nums lg:block" aria-hidden="true">
          {{ counter(active) }}
        </span>
      </div>
    </div>
  </section>
</template>
