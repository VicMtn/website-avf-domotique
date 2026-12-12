<script setup lang="ts">
import { demo, type Finish } from "@/content/demo";

/** Choix de la teinte du verre des pavés Loxone (Touch Pure Flex, Touch Pure) */
const finish = defineModel<Finish>({ required: true });
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm text-muted max-lg:justify-center"
    role="radiogroup"
    :aria-label="demo.finishLabel"
  >
    <button
      v-for="f in demo.finishes"
      :key="f.id"
      type="button"
      role="radio"
      class="flex items-center gap-1.5 rounded-full px-2 py-1 transition-colors hover:text-base-content"
      :class="finish === f.id ? 'text-base-content' : ''"
      :aria-checked="finish === f.id"
      @click="finish = f.id"
    >
      <span
        class="swatch size-4 rounded-full"
        :data-finish="f.id"
        :class="finish === f.id ? 'ring-2 ring-base-content ring-offset-2 ring-offset-base-200' : ''"
        aria-hidden="true"
      />
      {{ f.label }}
    </button>
  </div>
</template>

<style scoped>
.swatch[data-finish="anthracite"] {
  background: #2a2d31;
}
.swatch[data-finish="blanc-signal"] {
  background: #f7f8f8;
  box-shadow: inset 0 0 0 1px rgb(12 21 36 / 0.15);
}
</style>
