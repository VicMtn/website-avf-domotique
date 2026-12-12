<script setup lang="ts">
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { budgetHead, currency, drivers, driversTitle, example, perArea, rangeNote, ranges } from "@/content/budget";
import { cta } from "@/content/site";
</script>

<template>
  <section id="budget" class="bg-night band-pad text-on-night" aria-labelledby="budget-title">
    <div class="wrap">
      <SectionHeader
        id="budget-title"
        :eyebrow="budgetHead.eyebrow"
        :title="budgetHead.title"
        :lead="budgetHead.lead"
        night
      />

      <!-- Deux repères chiffrés -->
      <div class="grid gap-(--gap) md:grid-cols-2">
        <article
          v-for="r in ranges"
          :key="r.title"
          v-reveal
          class="grid content-start gap-6 rounded-box border border-rule-night bg-night-2 p-6 sm:p-8"
        >
          <div class="grid gap-2">
            <h3 class="text-title">{{ r.title }}</h3>
            <p class="text-sm text-on-night-2">{{ r.context }}</p>
          </div>
          <div class="grid gap-2 border-y border-rule-night py-5">
            <p class="flex flex-wrap items-baseline gap-x-3">
              <span class="text-sm font-medium text-on-night-2">{{ currency }}</span>
              <span class="text-display-s font-light tracking-[-0.03em] text-glow tabular-nums">
                {{ r.from }}<span class="text-on-night-2"> – </span>{{ r.to }}
              </span>
              <span class="text-lead text-on-night-2">{{ perArea }}</span>
            </p>
            <p class="text-sm text-on-night tabular-nums">{{ example(r) }}</p>
          </div>
          <ul class="grid gap-2 text-on-night-2">
            <li v-for="item in r.includes" :key="item" class="flex gap-3">
              <span class="mt-[0.6em] size-1.5 flex-none rounded-full bg-glow" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
      <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-[70ch] text-sm text-on-night-2">{{ rangeNote }}</p>
        <RouterLink
          :to="cta.to"
          class="btn flex-none self-start border-glow bg-glow text-amber-ink hover:bg-glow/90 sm:self-auto"
          >{{ cta.label }}</RouterLink
        >
      </div>

      <!-- Ce qui fait varier une offre -->
      <h3 class="mt-16 text-sm font-normal tracking-normal text-on-night-2 lg:mt-20">{{ driversTitle }}</h3>
      <ul class="mt-3 grid border-t border-on-night-2 sm:grid-cols-2 sm:gap-x-(--gap) lg:grid-cols-4">
        <li
          v-for="d in drivers"
          :key="d.title"
          class="grid content-start gap-2 border-b border-rule-night py-6 lg:border-b-0"
        >
          <h4 class="text-xl font-normal">{{ d.title }}</h4>
          <p class="text-on-night-2">{{ d.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
