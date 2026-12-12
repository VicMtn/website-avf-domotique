<script setup lang="ts">
import AppIcon from "@/components/ui/AppIcon.vue";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { team, teamHead } from "@/content/team";
</script>

<template>
  <section id="equipe" class="section-pad" aria-labelledby="equipe-title">
    <div class="wrap">
      <SectionHeader id="equipe-title" :eyebrow="teamHead.eyebrow" :title="teamHead.title" :lead="teamHead.lead" />
      <div class="grid gap-y-10 border-t border-base-content md:grid-cols-3 md:gap-x-(--gap)">
        <article v-for="(m, i) in team" :key="m.title" v-reveal="i * 100" class="grid content-start gap-3 pt-8">
          <AppIcon :name="m.icon" :size="28" :stroke="1.25" class="text-amber-deep" />
          <h3 class="mt-3 text-3xl leading-[1.1]">{{ m.title }}</h3>
          <p class="text-sm text-muted">{{ m.role }}</p>
          <p class="max-w-[40ch] text-ink-2">{{ m.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
