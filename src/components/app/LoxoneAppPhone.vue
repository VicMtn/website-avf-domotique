<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { appScreen as t } from "@/content/app";

/**
 * Téléphone affichant l'application Loxone (illustration interactive, d'après les visuels de loxone.com) :
 * barre verte, pastilles, favoris en tuiles sombres sur deux colonnes, tuile musique pleine largeur,
 * barre d'onglets flottante. Les tuiles réagissent ; la maison de démonstration vit dans ce composant.
 * Pas de logo Loxone : l'en-tête porte le nom de la maison.
 */
const alarmOn = ref(false);
const playing = ref(true);
const volume = ref(25);
const mood = ref(2);
const shade = ref(0);
const shadeManual = ref(false);
const setpoint = ref(21.5);
const doorOpen = ref(false);
let doorTimer: ReturnType<typeof setTimeout> | undefined;

const lightOn = computed(() => mood.value > 0);
const moodLabel = computed(() => t.light.moods[mood.value]!);
const shadeText = computed(() =>
  shadeManual.value ? t.shades.manual.replace("{n}", String(shade.value)) : t.shades.auto,
);
const setpointLabel = computed(() => setpoint.value.toFixed(1).replace(".", ","));

function cycleMood() {
  mood.value = mood.value >= t.light.moods.length - 1 ? 1 : mood.value + 1;
}
function toggleLight() {
  mood.value = lightOn.value ? 0 : 2;
}
function moveShade(delta: number) {
  shadeManual.value = true;
  shade.value = Math.min(100, Math.max(0, shade.value + delta));
}
function openDoor() {
  doorOpen.value = true;
  clearTimeout(doorTimer);
  doorTimer = setTimeout(() => (doorOpen.value = false), 4000);
}
onBeforeUnmount(() => clearTimeout(doorTimer));

/** Pictogrammes au trait (24 × 24) */
const icons = {
  menu: "M4 8h16M4 16h10",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM7 12h3l1.5-3 2 6 1.5-3h2",
  cloud: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z",
  news: "M5 5h12v14H6a1 1 0 0 1-1-1zM17 9h2v9a1 1 0 0 1-2 0M8 9h6M8 12h6M8 15h4",
  bell: "M12 4a5 5 0 0 0-5 5v4l-2 3h14l-2-3V9a5 5 0 0 0-5-5zM10 19a2 2 0 0 0 4 0",
  energy: "M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M12 6.5l-1.5-1.5M12 6.5L13.5 5M12 17.5l-1.5 1.5M12 17.5l1.5 1.5",
  bulb: "M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v1h6v-1c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3",
  shades: "M4 3.5h16M5.5 3.5v14M18.5 3.5v14M5.5 7.5h13M5.5 11h13M5.5 14.5h13M12 17.5v3",
  thermo: "M10 14.2V5a2 2 0 1 1 4 0v9.2a4 4 0 1 1-4 0zM12 10v6.5",
  door: "M7 3h10v18H7zM14 12h.01M4 21h16",
  star: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
  home: "M4 11l8-7 8 7v9H4z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
};
</script>

<template>
  <div class="phone" role="group" :aria-label="t.label">
    <div class="screen">
      <!-- Barre d'état et en-tête vert -->
      <div class="top">
        <p class="status" aria-hidden="true"><span>09:41</span><span>•••</span></p>
        <div class="bar">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons.menu" /></svg>
          <span class="font-semibold tracking-wide">{{ t.home }}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons.search" /></svg>
        </div>
      </div>

      <div class="body">
        <div class="chips" aria-hidden="true">
          <span class="chip"
            ><svg viewBox="0 0 24 24"><path :d="icons.heart" /></svg
          ></span>
          <span class="chip"
            ><svg viewBox="0 0 24 24"><path :d="icons.cloud" /></svg>{{ t.weather }}</span
          >
          <span class="chip"
            ><svg viewBox="0 0 24 24"><path :d="icons.news" /></svg>{{ t.news }}</span
          >
        </div>
        <p class="section-label">{{ t.favourites }}</p>

        <div class="tiles">
          <!-- Alarme -->
          <button
            type="button"
            class="tile"
            :aria-pressed="alarmOn"
            :aria-label="t.alarm.toggle"
            @click="alarmOn = !alarmOn"
          >
            <span class="tile-head">
              <svg viewBox="0 0 24 24" :class="alarmOn ? 'text-[#ff5a5f]' : 'text-[#9a9a9a]'">
                <path :d="icons.bell" />
              </svg>
              <span class="room">{{ t.rooms.outside }}</span>
            </span>
            <span class="title">{{ t.alarm.title }}</span>
            <span class="sub">{{ alarmOn ? t.alarm.on : t.alarm.off }}</span>
          </button>

          <!-- Énergie -->
          <div class="tile">
            <span class="tile-head">
              <svg viewBox="0 0 24 24" class="text-[#3ba7ff]"><path :d="icons.energy" /></svg>
              <span class="room">{{ t.rooms.central }}</span>
            </span>
            <span class="title">{{ t.energy.title }}</span>
            <span class="sub">{{ t.energy.text }}</span>
          </div>

          <!-- Musique : pleine largeur -->
          <div class="tile wide">
            <span class="flex items-start gap-3">
              <span class="cover" aria-hidden="true" />
              <span class="grid min-w-0 flex-1">
                <span class="room self-end text-right">{{ t.rooms.living }}</span>
                <span class="truncate text-[0.8rem] font-medium text-[#69d24a]">{{ t.music.track }}</span>
                <span class="truncate text-[0.68rem] text-[#9a9a9a]">{{ t.music.artist }}</span>
              </span>
            </span>
            <span class="progress" aria-hidden="true"><i :class="{ run: playing }" /></span>
            <span class="flex items-center justify-between">
              <span class="ctrl-group">
                <button type="button" :aria-label="t.music.less" @click="volume = Math.max(0, volume - 5)">−</button>
                <span class="w-6 text-center text-[0.7rem] tabular-nums">{{ volume }}</span>
                <button type="button" :aria-label="t.music.more" @click="volume = Math.min(100, volume + 5)">+</button>
              </span>
              <span class="ctrl-group">
                <button type="button" :aria-label="t.music.previous">⏮</button>
                <button type="button" :aria-label="t.music.play" @click="playing = !playing">
                  {{ playing ? "⏸" : "▶" }}
                </button>
                <button type="button" :aria-label="t.music.next">⏭</button>
              </span>
            </span>
          </div>

          <!-- Lumière -->
          <div class="tile">
            <span class="tile-head">
              <button
                type="button"
                class="icon-btn"
                :aria-pressed="lightOn"
                :aria-label="t.light.toggle"
                @click="toggleLight"
              >
                <svg viewBox="0 0 24 24" :class="lightOn ? 'text-[#ffd24a]' : 'text-[#9a9a9a]'">
                  <path :d="icons.bulb" />
                </svg>
              </button>
              <span class="room">{{ t.rooms.living }}</span>
            </span>
            <span class="title">{{ moodLabel }}</span>
            <span class="mt-auto flex items-center gap-1.5">
              <i class="pill" :class="{ on: lightOn }" aria-hidden="true" />
              <button type="button" class="select" :aria-label="t.light.change" @click="cycleMood">
                {{ t.light.mood }} ⌄
              </button>
            </span>
          </div>

          <!-- Ombrages -->
          <div class="tile">
            <span class="tile-head">
              <svg viewBox="0 0 24 24" :class="shadeManual ? 'text-[#e8e8e8]' : 'text-[#69d24a]'">
                <path :d="icons.shades" />
              </svg>
              <span class="room">{{ t.rooms.living }}</span>
            </span>
            <span class="title">{{ t.shades.title }}</span>
            <span class="sub">{{ shadeText }}</span>
            <span class="mt-auto grid grid-cols-2 gap-1.5">
              <button type="button" class="action" :aria-label="t.shades.up" @click="moveShade(-25)">⌃</button>
              <button type="button" class="action" :aria-label="t.shades.down" @click="moveShade(25)">⌄</button>
            </span>
          </div>

          <!-- Climat -->
          <div class="tile">
            <span class="tile-head">
              <svg viewBox="0 0 24 24" class="text-[#3ba7ff]"><path :d="icons.thermo" /></svg>
              <span class="room">{{ t.rooms.living }}</span>
            </span>
            <span class="title tabular-nums">{{ setpointLabel }}°</span>
            <span class="sub">{{ t.climate.text }}</span>
            <span class="mt-auto grid grid-cols-2 gap-1.5">
              <button
                type="button"
                class="action"
                :aria-label="t.climate.less"
                @click="setpoint = Math.max(16, setpoint - 0.5)"
              >
                −
              </button>
              <button
                type="button"
                class="action"
                :aria-label="t.climate.more"
                @click="setpoint = Math.min(26, setpoint + 0.5)"
              >
                +
              </button>
            </span>
          </div>

          <!-- Porte d'entrée -->
          <div class="tile">
            <span class="tile-head">
              <svg viewBox="0 0 24 24" :class="doorOpen ? 'text-[#69d24a]' : 'text-[#9a9a9a]'">
                <path :d="icons.door" />
              </svg>
              <span class="room">{{ t.rooms.entrance }}</span>
            </span>
            <span class="title">{{ t.door.title }}</span>
            <span class="sub">{{ doorOpen ? t.door.open : t.door.locked }}</span>
            <button type="button" class="action mt-auto" :aria-label="t.door.action" @click="openDoor">○</button>
          </div>
        </div>
      </div>

      <!-- Barre d'onglets flottante (décorative) -->
      <div class="tabbar" aria-hidden="true">
        <svg viewBox="0 0 24 24" class="text-[#69d24a]"><path :d="icons.star" /></svg>
        <svg viewBox="0 0 24 24"><path :d="icons.home" /></svg>
        <svg viewBox="0 0 24 24"><path :d="icons.grid" /></svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Téléphone : cadre et écran aux couleurs de l'application Loxone (fond noir, vert vif) */
.phone {
  --app-bg: #111111;
  --tile: #1f1f1f;
  --tile-2: #2a2a2a;
  --green: #6fd34c;
  --grey: #9a9a9a;
  width: min(100%, 19.5rem);
  padding: 0.55rem;
  border-radius: 2.6rem;
  background: #0b0b0c;
  box-shadow:
    0 0 0 1.5px #3a3c40,
    0 18px 36px rgb(12 21 36 / 0.25),
    0 40px 80px rgb(12 21 36 / 0.18);
}
.screen {
  position: relative;
  overflow: hidden;
  border-radius: 2.1rem;
  background: var(--app-bg);
  color: #f2f2f2;
  font-size: 0.75rem;
}
.top {
  background: linear-gradient(180deg, #76db52 0%, var(--green) 100%);
  color: #0d0d0d;
}
.status {
  display: flex;
  justify-content: space-between;
  padding: 0.7rem 1.4rem 0.2rem;
  font-size: 0.7rem;
  font-weight: 600;
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.35rem 1rem 0.7rem;
  font-size: 0.95rem;
}
.body {
  padding: 0.7rem 0.75rem 4.5rem;
}
.chips {
  display: flex;
  gap: 0.4rem;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  background: var(--tile);
  font-size: 0.68rem;
  font-weight: 600;
}
.section-label {
  margin: 0.8rem 0 0.45rem;
  color: #cfcfcf;
  font-size: 0.7rem;
}
.tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
}
.tile {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-height: 6.4rem;
  padding: 0.6rem;
  border-radius: 0.85rem;
  background: var(--tile);
  text-align: left;
}
.tile.wide {
  grid-column: span 2;
  gap: 0.5rem;
  min-height: 0;
}
.tile-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 0.35rem;
}
.room {
  color: var(--grey);
  font-size: 0.6rem;
}
.title {
  font-size: 0.8rem;
  font-weight: 600;
}
.sub {
  color: var(--grey);
  font-size: 0.64rem;
}
.cover {
  flex: none;
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 0.3rem;
  background: linear-gradient(135deg, #f3b763, #b8771c 55%, #1b2840);
}
.progress {
  display: block;
  height: 2px;
  border-radius: 1px;
  background: #3a3a3a;
}
.progress i {
  display: block;
  width: 38%;
  height: 100%;
  background: #d8d8d8;
}
@media (prefers-reduced-motion: no-preference) {
  .progress i.run {
    animation: track 30s linear infinite;
  }
}
@keyframes track {
  from {
    width: 10%;
  }
  to {
    width: 95%;
  }
}
.ctrl-group {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.15rem;
  border-radius: 0.5rem;
  background: #171717;
}
.ctrl-group button {
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  border-radius: 0.4rem;
  font-size: 0.72rem;
}
.action,
.select {
  display: grid;
  place-items: center;
  height: 1.7rem;
  border-radius: 0.5rem;
  background: #171717;
  font-size: 0.75rem;
}
.select {
  flex: 1;
  font-size: 0.65rem;
}
.pill {
  width: 0.5rem;
  height: 1.3rem;
  border-radius: 999px;
  background: #3a3a3a;
}
.pill.on {
  background: #ffd24a;
}
.icon-btn {
  border-radius: 0.4rem;
}
.tabbar {
  position: absolute;
  right: 0.9rem;
  bottom: 0.9rem;
  left: 0.9rem;
  display: flex;
  justify-content: space-around;
  padding: 0.6rem;
  border-radius: 999px;
  background: rgb(30 30 30 / 0.92);
  color: var(--grey);
  backdrop-filter: blur(8px);
}
svg {
  width: 1.15rem;
  height: 1.15rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.chip svg {
  width: 0.9rem;
  height: 0.9rem;
}
button {
  cursor: pointer;
}
button:hover {
  filter: brightness(1.25);
}
button:focus-visible {
  outline: 2px solid var(--green);
  outline-offset: 2px;
}
</style>
