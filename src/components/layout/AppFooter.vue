<script setup lang="ts">
import AppLogo from "@/components/ui/AppLogo.vue";
import { cta, footer, site } from "@/content/site";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="bg-night pt-[calc(var(--section-s)*0.6)] pb-8 text-on-night">
    <div class="wrap grid gap-8">
      <div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-(--gap)">
        <p class="text-display-s font-light tracking-[-0.03em] lg:col-span-8">
          <span v-for="line in footer.signature" :key="line" class="block">{{ line }}</span>
        </p>
        <RouterLink
          :to="cta.to"
          class="btn justify-self-start border-glow bg-glow px-6 text-amber-ink btn-lg hover:bg-glow/90 lg:col-span-4 lg:justify-self-end"
        >
          {{ cta.label }}
        </RouterLink>
      </div>

      <div class="grid gap-8 border-t border-rule-night pt-8 text-sm sm:grid-cols-2 lg:grid-cols-12 lg:gap-(--gap)">
        <div class="grid content-start gap-3 lg:col-span-4">
          <AppLogo />
          <p class="text-on-night-2">
            {{ site.legalName }}<br />
            {{ footer.descriptor }}
          </p>
        </div>

        <div class="lg:col-span-3">
          <h2 class="text-sm font-medium tracking-normal text-on-night">{{ footer.contactTitle }}</h2>
          <ul class="mt-3 grid gap-2 text-on-night-2">
            <li>{{ site.address.zip }} {{ site.address.city }} ({{ site.address.canton }})</li>
            <li>
              <a :href="`mailto:${site.email}`" class="nav-link hover:text-on-night">{{ site.email }}</a>
            </li>
            <li v-if="site.phone">
              <a :href="`tel:${site.phone.replace(/\s/g, '')}`" class="nav-link hover:text-on-night">{{
                site.phone
              }}</a>
            </li>
            <li>{{ site.area }}</li>
          </ul>
        </div>

        <nav class="lg:col-span-3" :aria-label="footer.sitemapTitle">
          <h2 class="text-sm font-medium tracking-normal text-on-night">{{ footer.sitemapTitle }}</h2>
          <ul class="mt-3 grid gap-2 text-on-night-2">
            <li v-for="item in footer.sitemap" :key="item.to">
              <RouterLink :to="item.to" class="nav-link hover:text-on-night">{{ item.label }}</RouterLink>
            </li>
          </ul>
        </nav>

        <div class="lg:col-span-2">
          <h2 class="text-sm font-medium tracking-normal text-on-night">{{ footer.infoTitle }}</h2>
          <ul class="mt-3 grid gap-2 text-on-night-2">
            <li v-for="item in footer.info" :key="item.to">
              <RouterLink :to="item.to" class="nav-link hover:text-on-night">{{ item.label }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <p class="border-t border-rule-night pt-6 text-xs text-on-night-2">
        © {{ year }} {{ site.legalName }}. {{ footer.trademark }} {{ footer.provisional }}
      </p>
    </div>
  </footer>
</template>
