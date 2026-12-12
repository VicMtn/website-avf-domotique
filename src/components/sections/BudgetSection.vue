<script setup lang="ts">
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { budgetHead, currency, drivers, driversTitle, example, perArea, rangeNote, ranges } from "@/content/budget";
import { cta } from "@/content/site";
</script>

<template>
  <section id="budget" class="bg-base-200 band-pad" aria-labelledby="budget-title">
    <div class="wrap">
      <SectionHeader
        id="budget-title"
        :eyebrow="budgetHead.eyebrow"
        :title="budgetHead.title"
        :lead="budgetHead.lead"
      />

      <!-- Deux repères chiffrés -->
      <div class="grid gap-(--gap) md:grid-cols-2">
        <article
          v-for="r in ranges"
          :key="r.title"
          v-reveal
          class="grid content-start gap-6 rounded-box bg-base-100 p-6 sm:p-8"
        >
          <div class="grid gap-2">
            <h3 class="text-title">{{ r.title }}</h3>
            <p class="text-sm text-muted">{{ r.context }}</p>
          </div>
          <div class="grid gap-2 border-y border-rule py-5">
            <p class="flex flex-wrap items-baseline gap-x-3">
              <span class="text-sm font-medium text-muted">{{ currency }}</span>
              <span class="text-display-s font-light tracking-[-0.03em] tabular-nums">
                {{ r.from }}<span class="text-muted"> – </span>{{ r.to }}
              </span>
              <span class="text-lead text-muted">{{ perArea }}</span>
            </p>
            <p class="text-sm text-ink-2 tabular-nums">{{ example(r) }}</p>
          </div>
          <ul class="grid gap-2 text-ink-2">
            <li v-for="item in r.includes" :key="item" class="flex gap-3">
              <span class="mt-[0.6em] size-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
      <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-[70ch] text-sm text-muted">{{ rangeNote }}</p>
        <RouterLink :to="cta.to" class="btn flex-none self-start btn-primary sm:self-auto">{{ cta.label }}</RouterLink>
      </div>

      <!-- Ce qui fait varier une offre -->
      <h3 class="mt-16 text-sm font-normal tracking-normal text-muted lg:mt-20">{{ driversTitle }}</h3>
      <ul class="mt-3 grid border-t border-base-content sm:grid-cols-2 sm:gap-x-(--gap) lg:grid-cols-4">
        <li
          v-for="d in drivers"
          :key="d.title"
          class="grid content-start gap-2 border-b border-rule py-6 lg:border-b-0"
        >
          <h4 class="text-xl font-normal">{{ d.title }}</h4>
          <p class="text-ink-2">{{ d.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
