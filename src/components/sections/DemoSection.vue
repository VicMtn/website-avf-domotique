<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import FinishPicker from "@/components/demo/FinishPicker.vue";
import GlassPad from "@/components/demo/GlassPad.vue";
import RoomScene from "@/components/demo/RoomScene.vue";
import TouchPure from "@/components/demo/TouchPure.vue";
import SectionHeader from "@/components/ui/SectionHeader.vue";
import { demo, type ControlId, type Finish } from "@/content/demo";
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
  momentIndex,
  playing,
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
const leds = computed(() => ({ lumiere: light.value > 0, musique: sound.value === "music", tele: tv.value }));

// La journée automatique tourne quand la section est à l'écran, sauf si le visiteur l'a mise en pause
// ou demande moins d'animations (il peut alors choisir les moments dans la frise).
const section = useTemplateRef<HTMLElement>("section");
const userPaused = ref(false);
let visible = false;
let observer: IntersectionObserver | undefined;
function sync() {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (visible && !userPaused.value && !calm) room.play();
  else room.pause();
}
function togglePlay() {
  userPaused.value = playing.value;
  sync();
}
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    },
    { threshold: 0.3 },
  );
  if (section.value) observer.observe(section.value);
});
onBeforeUnmount(() => observer?.disconnect());

// Commande affichée et teinte du verre (partagée par les deux pavés Loxone)
const control = ref<ControlId>("pure");
const finish = ref<Finish>("anthracite");
const caption = computed(() => demo.controls.tabs.find((c) => c.id === control.value)!.caption);

function onTabKey(e: KeyboardEvent) {
  const dirs: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  const d = dirs[e.key];
  if (!d) return;
  e.preventDefault();
  const tabs = demo.controls.tabs;
  const i = tabs.findIndex((c) => c.id === control.value);
  const next = tabs[(i + d + tabs.length) % tabs.length]!;
  control.value = next.id;
  document.getElementById(`control-${next.id}`)?.focus();
}

const fillText = (t: string, m: { time: string; label: string }) =>
  t.replace("{time}", m.time).replace("{label}", m.label);
</script>

<template>
  <section id="demo" ref="section" class="bg-base-200 band-pad" aria-labelledby="demo-title">
    <div class="wrap">
      <SectionHeader id="demo-title" :eyebrow="demo.head.eyebrow" :title="demo.head.title" :lead="demo.head.lead" />

      <!-- Mobile : intro, pièce, pavé, annonce, états, note. Grand écran : pièce à gauche, pavé à droite. -->
      <div class="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-x-(--gap)">
        <div class="grid gap-5 max-lg:contents lg:col-span-8">
          <div class="order-2 grid gap-4">
            <div
              class="aspect-16/10 overflow-hidden rounded-box text-ink-2 transition-colors duration-300 ease-(--ease-standard)"
              :class="roomTone"
            >
              <RoomScene
                :light="light"
                :shade="shade"
                :smooth="!adjusting"
                :sound="sound"
                :tv="tv"
                :film="film"
                :hour="moment.hour"
              />
            </div>

            <!-- Frise de la journée automatique : la journée avance seule, on peut mettre en pause ou choisir un moment -->
            <div class="flex items-center gap-3">
              <button
                type="button"
                class="btn btn-circle size-9 min-h-0 flex-none border-rule bg-base-100 btn-sm"
                :aria-label="playing ? demo.day.pause : demo.day.play"
                @click="togglePlay"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path v-if="playing" d="M4 2h3v12H4zM9 2h3v12H9z" />
                  <path v-else d="M4 2l10 6-10 6z" />
                </svg>
              </button>
              <ol class="grid flex-1 grid-cols-5 gap-1" :aria-label="demo.day.title">
                <li v-for="(m, i) in demo.moments" :key="m.time">
                  <button
                    type="button"
                    class="grid w-full gap-0.5 border-t-2 pt-2 text-left transition-colors"
                    :class="
                      i === momentIndex
                        ? 'border-amber-deep text-base-content'
                        : 'border-rule text-muted hover:text-base-content'
                    "
                    :aria-current="i === momentIndex ? 'step' : undefined"
                    :aria-label="fillText(demo.day.goTo, m)"
                    @click="room.goTo(i)"
                  >
                    <span class="text-xs tabular-nums">{{ m.time }}</span>
                    <span class="truncate text-sm max-sm:hidden">{{ m.label }}</span>
                  </button>
                </li>
              </ol>
            </div>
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
          <!-- Choix de la commande : toutes pilotent la même pièce -->
          <div class="order-1 grid gap-3">
            <div
              class="grid grid-cols-2 gap-1.5"
              role="tablist"
              :aria-label="demo.controls.tablist"
              @keydown="onTabKey"
            >
              <button
                v-for="c in demo.controls.tabs"
                :id="`control-${c.id}`"
                :key="c.id"
                type="button"
                role="tab"
                class="grid gap-0.5 rounded-field border px-3 py-2 text-left transition-colors"
                :class="
                  control === c.id
                    ? 'border-base-content bg-base-100 text-base-content'
                    : 'border-rule text-muted hover:border-base-content hover:text-base-content'
                "
                :aria-selected="control === c.id"
                aria-controls="control-panel"
                :tabindex="control === c.id ? 0 : -1"
                @click="control = c.id"
              >
                <span class="text-sm font-medium">{{ c.label }}</span>
                <span class="text-xs text-muted">{{ c.tag }}</span>
              </button>
            </div>
          </div>

          <div id="control-panel" class="order-3 grid gap-5" role="tabpanel" :aria-labelledby="`control-${control}`">
            <div class="grid min-h-[21rem] place-items-center">
              <GlassPad
                v-if="control === 'flex'"
                :finish="finish"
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
              <TouchPure
                v-else
                :finish="finish"
                :playing="sound !== 'off'"
                @light="room.press('lumiere')"
                @leave="room.press('depart')"
                @music-start="room.press('musique')"
                @arrow-down="room.arrowDown"
                @arrow-up="room.arrowUp"
                @arrow-key="room.arrowKey"
              />
            </div>

            <!-- Sous le Touch Pure Flex : ce qui distingue fonctions et scénarios -->
            <ul v-if="control === 'flex'" class="grid justify-center gap-1 text-sm text-ink-2">
              <li class="flex items-center gap-2">
                <span class="size-1.5 rounded-full bg-base-content" aria-hidden="true" />{{ demo.legend.functions }}
              </li>
              <li class="flex items-center gap-2">
                <span class="size-1.5 rounded-full bg-base-content" aria-hidden="true" />{{ demo.legend.scenes }}
              </li>
            </ul>
            <FinishPicker v-model="finish" class="justify-center" />
            <p class="text-center text-sm text-ink-2">{{ caption }}</p>

            <!-- Annonce : ce que fait le bâtiment (lue par les lecteurs d'écran) -->
            <div class="grid min-h-40 content-start gap-1.5" :aria-live="adjusting ? 'off' : 'polite'">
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
