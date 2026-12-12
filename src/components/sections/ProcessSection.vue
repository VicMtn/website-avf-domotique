<script setup lang="ts">
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { processHead, starts, startsTitle, steps, stepsTitle } from "@/content/process";

const num = (i: number) => String(i + 1).padStart(2, "0");
</script>

<template>
  <section id="approche" class="section-pad" aria-labelledby="approche-title">
    <div class="wrap">
      <SectionHeader
        id="approche-title"
        :eyebrow="processHead.eyebrow"
        :title="processHead.title"
        :lead="processHead.lead"
      />

      <!-- Points de départ : cartes à faire défiler sur mobile, trois colonnes ensuite -->
      <h3 class="text-sm font-normal tracking-normal text-muted">{{ startsTitle }}</h3>
      <div class="mt-3 max-md:swipe md:grid md:grid-cols-3 md:gap-(--gap) md:border-t md:border-base-content">
        <article
          v-for="s in starts"
          :key="s.title"
          v-reveal
          class="grid content-start gap-3 max-md:swipe-card max-md:rounded-box max-md:border max-md:border-rule max-md:p-5 md:pt-8"
        >
          <h4 class="text-3xl leading-[1.1] font-light tracking-[-0.03em]">{{ s.title }}</h4>
          <p class="text-lead leading-[1.35]">{{ s.lead }}</p>
          <p class="max-w-[40ch] text-ink-2">{{ s.text }}</p>
        </article>
      </div>

      <h3 class="mt-16 text-sm font-normal tracking-normal text-muted lg:mt-20">{{ stepsTitle }}</h3>
      <ol class="mt-3 grid gap-y-10 border-t border-base-content pt-8 sm:grid-cols-2 sm:gap-x-(--gap) lg:grid-cols-4">
        <li
          v-for="(s, i) in steps"
          :key="s.title"
          v-reveal="i * 100"
          class="grid content-start gap-x-4 gap-y-1 max-sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-3"
        >
          <span
            class="text-3xl leading-[1.2] font-extralight tracking-[-0.04em] text-muted tabular-nums max-sm:row-span-2 sm:text-display-s sm:leading-none"
            aria-hidden="true"
          >
            {{ num(i) }}
          </span>
          <h4 class="text-2xl font-normal sm:mt-3">{{ s.title }}</h4>
          <p class="max-w-[36ch] text-ink-2 max-sm:col-start-2">{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
