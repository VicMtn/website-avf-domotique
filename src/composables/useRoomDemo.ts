import { computed, onBeforeUnmount, ref } from "vue";
import {
  controls as c,
  demo,
  initialRoom,
  scenes,
  soundScenes,
  type KeyId,
  type RoomState,
  type Scene,
  type Sound,
  type Target,
} from "@/content/demo";

/** Vitesse des ombrages, en % par seconde : doigt maintenu, puis course complète après un appui */
const HOLD_SPEED = 45;
const TRAVEL_SPEED = 75;
/** En dessous, un appui sur une flèche est un « tap » : course complète des ombrages */
const TAP_MS = 300;
/** Flèche maintenue sur un autre réglage : premier pas, puis répétition */
const REPEAT_DELAY_MS = 450;
const REPEAT_MS = 200;
/** Durée d'affichage d'un message bref sur l'écran du pavé (scénario) */
const FLASH_MS = 1400;
/** Après une commande, l'écran montre la valeur réglée, puis revient à l'heure */
const VALUE_MS = 5000;
/** Durée de chaque moment de la journée automatique */
export const MOMENT_MS = 4200;
/** Après une reprise en main, la maison reprend son programme au moment suivant */
export const RESUME_MS = 9000;

export type Arrow = "up" | "down";

type Outcome =
  "lightOff" | "lightAt" | "shadesSelected" | "shades" | "climate" | "volume" | "nothing" | "sceneOff" | Scene;

const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n));
const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const isScene = (k: KeyId): k is Scene => k in scenes;
/** 21.5 -> « 21,5 » */
const decimal = (n: number) => n.toFixed(1).replace(".", ",");

/**
 * État et commandes de la démo.
 * Par défaut, la maison suit seule sa journée (programme automatique, en boucle), comme une installation Loxone.
 * Le pavé (Touch Pure Flex) sert à reprendre la main : une pression active et sélectionne une fonction,
 * les flèches la règlent. Après une reprise en main, le programme reprend au moment suivant.
 */
export function useRoomDemo() {
  const light = ref(initialRoom.light);
  /** Intensité retrouvée au prochain allumage */
  const lastLight = ref(initialRoom.light || 100);
  const shade = ref(initialRoom.shade);
  const sound = ref<Sound>(initialRoom.sound);
  const tv = ref(initialRoom.tv);
  const volume = ref(c.volume);
  const setpoint = ref(c.setpoint);

  /** Fonction que règlent les flèches */
  const selected = ref<Target>("lumiere");
  const activeScene = ref<Scene | null>(null);
  /** Dernier scénario arrêté par une seconde pression (pour l'annonce) */
  const offScene = ref<Scene | null>(null);

  /** Journée automatique : moment affiché, programme en marche ou en pause */
  const momentIndex = ref(0);
  const playing = ref(false);
  /** Le visiteur a repris la main : le programme attend le moment suivant */
  const overridden = ref(false);

  const outcome = ref<Outcome | null>(null);
  /** Dernière touche pressée et compteur d'appuis : relance le rétroéclairage de la touche */
  const last = ref<KeyId | null>(null);
  const presses = ref(0);
  /** Ombrages en mouvement continu (pas de transition CSS pendant ce temps) */
  const adjusting = ref(false);
  /** Message bref de l'écran (scénario) */
  const flash = ref<string | null>(null);
  /** L'écran montre la valeur de la fonction sélectionnée (sinon l'heure) */
  const showValue = ref(false);

  let frame = 0;
  let lastTick = 0;
  let speed = HOLD_SPEED;
  let direction = 1;
  let holding = false;
  let holdStart = 0;
  let repeat: ReturnType<typeof setTimeout> | undefined;
  let flashTimer: ReturnType<typeof setTimeout> | undefined;
  let valueTimer: ReturnType<typeof setTimeout> | undefined;
  let dayTimer: ReturnType<typeof setTimeout> | undefined;

  const moment = computed(() => demo.moments[momentIndex.value]!);
  const nextMoment = computed(() => demo.moments[(momentIndex.value + 1) % demo.moments.length]!);
  const film = computed(() => tv.value && sound.value === "film");
  const shadePct = computed(() => Math.round(shade.value));

  function apply(state: Partial<RoomState>) {
    if (state.light !== undefined) {
      light.value = state.light;
      if (state.light > 0) lastLight.value = state.light;
    }
    if (state.shade !== undefined) shade.value = state.shade;
    if (state.sound !== undefined) sound.value = state.sound;
    if (state.tv !== undefined) tv.value = state.tv;
  }

  // La pièce démarre dans l'ambiance du premier moment de la journée
  apply(demo.moments[0]!.room);

  function showFlash(text: string) {
    flash.value = text;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => (flash.value = null), FLASH_MS);
  }

  function revealValue() {
    showValue.value = true;
    clearTimeout(valueTimer);
    valueTimer = setTimeout(() => (showValue.value = false), VALUE_MS);
  }

  // ——— Journée automatique ———

  /** Affiche un moment de la journée et applique son ambiance */
  function enterMoment(i: number) {
    momentIndex.value = (i + demo.moments.length) % demo.moments.length;
    overridden.value = false;
    activeScene.value = null;
    outcome.value = null;
    stopShade();
    apply(moment.value.room);
  }

  function schedule(ms: number) {
    clearTimeout(dayTimer);
    if (!playing.value) return;
    dayTimer = setTimeout(() => {
      enterMoment(momentIndex.value + 1);
      schedule(MOMENT_MS);
    }, ms);
  }

  /** Lance la journée automatique (section visible) */
  function play() {
    if (playing.value) return;
    playing.value = true;
    if (!overridden.value) apply(moment.value.room);
    schedule(overridden.value ? RESUME_MS : MOMENT_MS);
  }

  function pause() {
    playing.value = false;
    clearTimeout(dayTimer);
  }

  /** Saute à un moment de la frise */
  function goTo(i: number) {
    enterMoment(i);
    schedule(MOMENT_MS);
  }

  /** Commande manuelle : le programme attend, puis reprend au moment suivant */
  function takeHand(keepScene = false) {
    overridden.value = true;
    if (!keepScene) activeScene.value = null;
    schedule(RESUME_MS);
  }

  // ——— Touches ———

  function press(key: KeyId) {
    stopShade();
    stopRepeat();
    last.value = key;
    presses.value += 1;
    flash.value = null;

    if (isScene(key)) {
      takeHand(true);
      // Seconde pression sur un scénario en cours : il s'arrête (son et télé coupés)
      if (activeScene.value === key && key !== "nuit" && key !== "depart") {
        apply({ sound: "off", tv: false });
        activeScene.value = null;
        offScene.value = key;
        outcome.value = "sceneOff";
        return;
      }
      apply(scenes[key]);
      activeScene.value = key;
      outcome.value = key;
      if (soundScenes.includes(key)) selected.value = "volume";
      showFlash(demo.matrix[key]);
      return;
    }

    takeHand();
    selected.value = key;
    revealValue();
    switch (key) {
      case "lumiere":
        if (light.value > 0) {
          lastLight.value = light.value;
          light.value = 0;
          outcome.value = "lightOff";
        } else {
          light.value = lastLight.value;
          outcome.value = "lightAt";
        }
        break;
      case "ombrage":
        outcome.value = "shadesSelected";
        break;
      case "climat":
        outcome.value = "climate";
        break;
    }
  }

  // ——— Flèches : réglage de la fonction sélectionnée (ou de celle qu'impose la commande) ———

  /** Un pas de réglage de la fonction sélectionnée ; faux si elle est éteinte */
  function step(arrow: Arrow): boolean {
    const sign = arrow === "up" ? 1 : -1;
    switch (selected.value) {
      case "lumiere":
        if (light.value === 0) return off();
        light.value = clamp(light.value + sign * c.lightStep, c.lightMin, 100);
        lastLight.value = light.value;
        outcome.value = "lightAt";
        return true;
      case "climat":
        setpoint.value = clamp(setpoint.value + sign * c.setpointStep, c.setpointMin, c.setpointMax);
        outcome.value = "climate";
        return true;
      case "volume":
        if (sound.value === "off") return off();
        return changeVolume(sign);
      default:
        return false;
    }
  }
  function changeVolume(sign: number) {
    volume.value = clamp(volume.value + sign * c.volumeStep, 0, c.volumeMax);
    outcome.value = "volume";
    return true;
  }
  function off() {
    outcome.value = "nothing";
    return false;
  }

  function stopRepeat() {
    clearTimeout(repeat);
    repeat = undefined;
  }

  /** La commande impose sa fonction (Touch Pure, application) ou règle celle sélectionnée (Touch Pure Flex) */
  function target(t?: Target) {
    if (t) selected.value = t;
  }

  /** Doigt posé sur une flèche */
  function arrowDown(arrow: Arrow, t?: Target) {
    target(t);
    // Régler le volume d'un scénario ne l'interrompt pas
    takeHand(selected.value === "volume");
    flash.value = null;
    revealValue();
    if (selected.value === "ombrage") return holdShade(arrow === "down" ? 1 : -1);
    stopRepeat();
    if (!step(arrow)) return;
    const again = () => {
      if (step(arrow)) repeat = setTimeout(again, REPEAT_MS);
    };
    repeat = setTimeout(again, REPEAT_DELAY_MS);
  }

  /** Doigt relevé (lifted) ou sorti de la flèche */
  function arrowUp(lifted: boolean) {
    stopRepeat();
    if (selected.value === "ombrage") releaseShade(lifted);
  }

  /** Flèche activée au clavier (Entrée, Espace) : course complète des ombrages, sinon un pas */
  function arrowKey(arrow: Arrow, t?: Target) {
    target(t);
    // Régler le volume d'un scénario ne l'interrompt pas
    takeHand(selected.value === "volume");
    flash.value = null;
    revealValue();
    if (selected.value === "ombrage") travelShade(arrow === "down" ? 1 : -1);
    else step(arrow);
  }

  /** Bouton « stop » des ombrages (application) */
  function stopShades() {
    target("ombrage");
    takeHand();
    stopShade();
    outcome.value = "shades";
  }

  // ——— Ombrages : appui bref = course complète, appui maintenu = arrêt au relâchement ———

  function animate() {
    cancelAnimationFrame(frame);
    adjusting.value = true;
    lastTick = performance.now();
    const tick = (now: number) => {
      shade.value = clamp(shade.value + (direction * speed * (now - lastTick)) / 1000);
      lastTick = now;
      if (shade.value <= 0 || shade.value >= 100) return stopShade();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  function stopShade() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (adjusting.value) {
      adjusting.value = false;
      shade.value = Math.round(shade.value);
    }
  }

  /** Course complète jusqu'en butée (instantanée si le visiteur demande moins d'animations) */
  function travel() {
    speed = TRAVEL_SPEED;
    outcome.value = "shades";
    if (reducedMotion()) {
      stopShade();
      shade.value = direction > 0 ? 100 : 0;
    } else {
      animate();
    }
  }

  function travelShade(dir: 1 | -1) {
    holding = false;
    direction = dir;
    travel();
  }

  function holdShade(dir: 1 | -1) {
    holding = true;
    holdStart = performance.now();
    direction = dir;
    speed = HOLD_SPEED;
    outcome.value = "shades";
    shade.value = clamp(shade.value + dir * 2);
    animate();
  }

  function releaseShade(lifted: boolean) {
    if (holding) {
      holding = false;
      if (lifted && frame && performance.now() - holdStart < TAP_MS) travel();
      else stopShade();
    } else if (!frame) {
      stopShade();
    }
  }

  // ——— Ce que montrent le pavé, la pièce et la zone d'annonce ———

  const lightLabel = computed(() =>
    light.value === 0
      ? demo.lightStates.off
      : light.value === 100
        ? demo.lightStates.full
        : fill(demo.lightStates.dim, { n: light.value }),
  );
  const shadeLabel = computed(() => {
    const p = shadePct.value;
    return p === 0
      ? demo.shadeStates.open
      : p === 100
        ? demo.shadeStates.closed
        : fill(demo.shadeStates.partial, { n: p });
  });
  const soundLabel = computed(() => fill(demo.soundStates[sound.value], { v: volume.value }));
  const climateLabel = computed(() => `${decimal(setpoint.value)}\u00a0°C`);

  /** Écran à matrice LED : l'heure au repos, la valeur de la fonction après une commande */
  const display = computed(() => {
    if (adjusting.value) return `${shadePct.value}%`;
    if (flash.value) return flash.value;
    if (!showValue.value) return moment.value.time;
    const vol = `${demo.matrix.volume}${String(volume.value).padStart(2, "\u2007")}`;
    switch (selected.value) {
      case "lumiere":
        return light.value === 0 ? demo.matrix.off : `${light.value}%`;
      case "ombrage":
        return `${shadePct.value}%`;
      case "climat":
        return `${decimal(setpoint.value)}°`;
      default:
        // Volume
        return sound.value === "off" ? demo.matrix.off : vol;
    }
  });

  /** État annoncé par chaque touche (aria-pressed) */
  const pressed = computed<Record<KeyId, boolean>>(() => ({
    lumiere: light.value > 0,
    ombrage: selected.value === "ombrage",
    climat: selected.value === "climat",
    musique: activeScene.value === "musique",
    tele: activeScene.value === "tele",
    cinema: activeScene.value === "cinema",
    repas: activeScene.value === "repas",
    nuit: activeScene.value === "nuit",
    depart: activeScene.value === "depart",
  }));

  const message = computed<{ head?: string; text: string; aside?: string }>(() => {
    const m = moment.value;
    const msg = demo.messages;
    if (!overridden.value) return { head: `${m.time} · ${m.label}`, text: m.with, aside: m.without };
    const resume = playing.value
      ? fill(msg.resume, { time: nextMoment.value.time, label: nextMoment.value.label.toLowerCase() })
      : undefined;
    const say = (text: string) => ({ head: msg.takeOver, text, aside: resume });
    switch (outcome.value) {
      case null:
        return { text: demo.hint };
      case "lightAt":
        return say(fill(msg.lightAt, { n: light.value }));
      case "shades": {
        const p = shadePct.value;
        return say(p === 0 ? msg.shadesOpen : p === 100 ? msg.shadesClosed : fill(msg.shadesAt, { n: p }));
      }
      case "climate":
        return say(fill(msg.climate, { n: climateLabel.value }));
      case "volume":
        return say(fill(msg.volume, { n: volume.value }));
      case "nothing":
        return say(selected.value === "lumiere" ? msg.lightIsOff : msg.nothingToAdjust);
      case "sceneOff": {
        const name = demo.keys.find((k) => k.id === offScene.value)?.label ?? "";
        return say(fill(msg.sceneOff, { name }));
      }
      default:
        return say(msg[outcome.value]);
    }
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    clearTimeout(repeat);
    clearTimeout(flashTimer);
    clearTimeout(valueTimer);
    clearTimeout(dayTimer);
  });

  return {
    light,
    shade,
    shadePct,
    sound,
    tv,
    volume,
    setpoint,
    film,
    selected,
    activeScene,
    moment,
    nextMoment,
    momentIndex,
    playing,
    overridden,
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
    press,
    arrowDown,
    arrowUp,
    arrowKey,
    stopShades,
    play,
    pause,
    goTo,
  };
}
