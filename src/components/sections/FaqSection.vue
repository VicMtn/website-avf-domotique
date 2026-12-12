<script setup lang="ts">
import { faq, faqHead } from "@/content/faq";
</script>

<template>
  <section id="faq" class="bg-base-200 band-pad" aria-labelledby="faq-title">
    <div class="wrap grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-(--gap)">
      <div v-reveal class="grid content-start gap-5 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:col-span-4">
        <p class="eyebrow">{{ faqHead.eyebrow }}</p>
        <h2 id="faq-title" class="max-w-[18ch] text-section">{{ faqHead.title }}</h2>
        <p class="max-w-[46ch] text-lead text-ink-2">{{ faqHead.lead }}</p>
        <RouterLink
          :to="faqHead.ask.to"
          class="btn mt-3 justify-self-start rounded-full border-base-content bg-transparent px-8 hover:bg-base-content hover:text-base-100"
        >
          {{ faqHead.ask.label }}
        </RouterLink>
      </div>

      <!-- Une seule réponse ouverte à la fois (attribut name des <details>) -->
      <div class="border-t border-base-content lg:col-span-8 lg:col-start-5">
        <details
          v-for="(f, i) in faq"
          :key="f.q"
          name="faq"
          class="collapse-arrow collapse rounded-none border-b border-rule"
          :open="i === 0"
        >
          <summary
            class="collapse-title min-h-13 py-6 pl-0 text-xl leading-[1.3] font-medium tracking-[-0.01em] transition-colors duration-200 after:end-1! hover:text-amber-deep focus-visible:text-amber-deep"
          >
            {{ f.q }}
          </summary>
          <div class="collapse-content pl-0">
            <p class="max-w-[62ch] text-ink-2 sm:pr-12">{{ f.a }}</p>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>
