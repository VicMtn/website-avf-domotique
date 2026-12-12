<script setup lang="ts">
import { computed } from "vue";
import GlassPad from "@/components/demo/GlassPad.vue";
import RoomScene from "@/components/demo/RoomScene.vue";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { demo } from "@/content/demo";
import { useRoomDemo } from "@/composables/useRoomDemo";

const room = useRoomDemo();
const {
  light,
  shade,
  sound,
  tv,
  film,
  selected,
  moment,
  last,
  presses,
  adjusting,
  display,
  pressed,
  message,
  lightLabel,
  shadeLabel,
  soundLabel,
  climateLabel,
} = room;

/** Fond de la pièce : pénombre éteinte, chaud quand la lumière est tamisée, blanc en lumière vive */
const roomTone = computed(() =>
  light.value === 0
    ? "bg-base-300"
    : light.value < 70
      ? "bg-[color-mix(in_oklab,var(--color-glow)_16%,var(--color-base-100))]"
      : "bg-base-100",
);
/** LED d'état : sous Lumière, Musique et Télé */
const leds = computed(() => ({ lumiere: light.value > 0, musique: sound.value !== "off", tele: tv.value }));
</script>

<template>
  <section id="demo" class="bg-base-200 band-pad" aria-labelledby="demo-title">
    <div class="wrap">
      <SectionHeader id="demo-title" :eyebrow="demo.head.eyebrow" :title="demo.head.title" :lead="demo.head.lead" />

      <!-- Mobile : intro, pièce, pavé, annonce, états, note. Grand écran : pièce à gauche, pavé à droite. -->
      <div class="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-x-(--gap)">
        <div class="grid gap-5 max-lg:contents lg:col-span-8">
          <div
            class="order-2 aspect-16/10 overflow-hidden rounded-box text-ink-2 transition-colors duration-300 ease-(--ease-standard)"
            :class="roomTone"
          >
            <RoomScene
              :light="light"
              :shade="shade"
              :smooth="!adjusting"
              :sound="sound"
              :tv="tv"
              :film="film"
              :hour="moment?.hour ?? null"
            />
          </div>

          <dl class="order-4 grid grid-cols-2 gap-x-(--gap) gap-y-4 border-t border-rule pt-4 sm:grid-cols-5">
            <div>
              <dt class="text-sm text-muted">{{ demo.readout.light }}</dt>
              <dd class="text-xl">{{ lightLabel }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">{{ demo.readout.shades }}</dt>
              <dd class="text-xl tabular-nums">{{ shadeLabel }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">{{ demo.readout.sound }}</dt>
              <dd class="text-xl">{{ soundLabel }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">{{ demo.readout.tv }}</dt>
              <dd class="text-xl">{{ demo.tvStates[+tv] }}</dd>
            </div>
            <div>
              <dt class="text-sm text-muted">{{ demo.readout.climate }}</dt>
              <dd class="text-xl tabular-nums">{{ climateLabel }}</dd>
            </div>
          </dl>

          <p class="order-5 text-sm text-muted lg:max-w-[40rem]">{{ demo.note }}</p>
        </div>

        <div class="grid gap-6 max-lg:contents lg:col-span-4">
          <div class="order-1 grid gap-2">
            <p class="text-sm text-muted">{{ demo.place }}</p>
            <h3 class="text-title">{{ demo.name }}</h3>
            <p class="text-ink-2">{{ demo.text }}</p>
          </div>

          <div class="order-3 grid gap-5">
            <GlassPad
              class="max-lg:justify-self-center lg:justify-self-start"
              :display="display"
              :selected="selected"
              :leds="leds"
              :pressed="pressed"
              :last="last"
              :presses="presses"
              @press="room.press"
              @arrow-down="room.arrowDown"
              @arrow-up="room.arrowUp"
              @arrow-key="room.arrowKey"
            />
            <!-- Annonce : ce que la maison vient de faire (lue par les lecteurs d'écran) -->
            <div class="grid min-h-44 content-start gap-1.5" :aria-live="adjusting ? 'off' : 'polite'">
              <p v-if="message.head" class="text-sm font-medium text-amber-deep tabular-nums">{{ message.head }}</p>
              <p class="text-lead">{{ message.text }}</p>
              <p v-if="message.aside" class="text-ink-2">{{ message.aside }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
