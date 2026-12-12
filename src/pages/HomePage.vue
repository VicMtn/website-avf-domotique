<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { usePageMeta } from "@/composables/usePageMeta";
import { faqPage, localBusiness } from "@/content/structuredData";
import { site } from "@/content/site";
import HeroSection from "@/components/sections/HeroSection.vue";
import DomainsSection from "@/components/sections/DomainsSection.vue";
import DemoSection from "@/components/sections/DemoSection.vue";
import AppSection from "@/components/sections/AppSection.vue";
import ExamplesSection from "@/components/sections/ExamplesSection.vue";
import LoxoneSection from "@/components/sections/LoxoneSection.vue";
import StatementBand from "@/components/sections/StatementBand.vue";
import ProcessSection from "@/components/sections/ProcessSection.vue";
import BudgetSection from "@/components/sections/BudgetSection.vue";
import TeamSection from "@/components/sections/TeamSection.vue";
import FaqSection from "@/components/sections/FaqSection.vue";
import ContactSection from "@/components/sections/ContactSection.vue";

usePageMeta({ title: "", shareTitle: site.shareTitle });
useHead({
  script: [
    { type: "application/ld+json", innerHTML: JSON.stringify(localBusiness) },
    { type: "application/ld+json", innerHTML: JSON.stringify(faqPage) },
  ],
});
</script>

<template>
  <HeroSection />
  <DemoSection />
  <AppSection />
  <DomainsSection />
  <ExamplesSection />
  <LoxoneSection />
  <StatementBand />
  <ProcessSection />
  <BudgetSection />
  <TeamSection />
  <FaqSection />
  <ContactSection />
</template>
