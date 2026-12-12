<script setup lang="ts">
import ContactForm from "@/components/contact/ContactForm.vue";
import { contactHead, coordinates } from "@/content/contact";
</script>

<template>
  <!-- Espacement resserré : dernière section avant le pied de page -->
  <section id="contact" class="py-[calc(var(--section-s)*0.7)]" aria-labelledby="contact-title">
    <div class="wrap grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12 lg:items-start lg:gap-(--gap)">
      <div v-reveal class="grid content-start gap-5 lg:col-span-5">
        <p class="eyebrow">{{ contactHead.eyebrow }}</p>
        <h2 id="contact-title" class="max-w-[18ch] text-section">{{ contactHead.title }}</h2>
        <p class="max-w-[46ch] text-lead text-ink-2">{{ contactHead.lead }}</p>

        <dl class="mt-5 border-t border-base-content">
          <div
            v-for="c in coordinates"
            :key="c.label"
            class="grid gap-1 border-b border-rule py-4 wrap-anywhere min-[30rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] min-[30rem]:items-baseline min-[30rem]:gap-4"
          >
            <dt class="text-sm text-muted">{{ c.label }}</dt>
            <dd class="font-medium">
              <a v-if="c.href" :href="c.href" class="underline-offset-4 hover:text-amber-deep hover:underline">
                {{ c.value }}
              </a>
              <template v-else>{{ c.value }}</template>
            </dd>
          </div>
        </dl>
      </div>

      <div v-reveal="100" class="lg:col-span-6 lg:col-start-7">
        <ContactForm />
      </div>
    </div>
  </section>
</template>
