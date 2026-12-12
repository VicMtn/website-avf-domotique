<script setup lang="ts">
import LoxoneAppPhone from "@/components/app/LoxoneAppPhone.vue";
import { appFacts, appFeatures, appHead, appScreen, appTry } from "@/content/app";
</script>

<template>
  <section id="application" class="bg-night section-pad text-on-night" aria-labelledby="application-title">
    <div class="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-(--gap)">
      <div class="grid content-start gap-8 lg:col-span-7">
        <div v-reveal class="grid gap-5">
          <p class="eyebrow text-on-night-2!">{{ appHead.eyebrow }}</p>
          <h2 id="application-title" class="max-w-[18ch] text-section">{{ appHead.title }}</h2>
          <p class="max-w-[46ch] text-lead text-on-night-2">{{ appHead.lead }}</p>
        </div>

        <ul class="grid gap-x-(--gap) border-t border-on-night-2 sm:grid-cols-2">
          <li v-for="f in appFeatures" :key="f.title" class="grid content-start gap-1 border-b border-rule-night py-4">
            <strong class="font-medium">{{ f.title }}</strong>
            <span class="text-on-night-2">{{ f.text }}</span>
          </li>
        </ul>

        <ul class="flex flex-wrap gap-2">
          <li v-for="fact in appFacts" :key="fact" class="rounded-full bg-night-2 px-3 py-1.5 text-sm text-on-night-2">
            {{ fact }}
          </li>
        </ul>

        <p class="text-on-night-2">
          {{ appTry.text }}
          <a
            :href="appTry.link.href"
            target="_blank"
            rel="noopener"
            class="font-medium text-on-night underline underline-offset-4 hover:text-glow"
          >
            {{ appTry.link.label }}
          </a>
        </p>
      </div>

      <figure v-reveal="100" class="grid justify-items-center gap-3 lg:col-span-5">
        <LoxoneAppPhone />
        <figcaption class="text-sm text-on-night-2">{{ appScreen.note }}</figcaption>
      </figure>
    </div>
  </section>
</template>
