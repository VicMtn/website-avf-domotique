import { computed, onBeforeUnmount, ref } from "vue";
import {
  controls as c,
  demo,
  initialRoom,
  scenes,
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
/** Durée d'affichage d'un message bref sur l'écran du pavé */
const FLASH_MS = 1400;
/** Durée de chaque moment du mode Auto */
const MOMENT_MS = 4200;

export type Arrow = "up" | "down";

type Outcome =
  | "lightOff"
  | "lightAt"
  | "shadesSelected"
  | "shades"
  | "climate"
  | "musicOn"
  | "musicOff"
  | "tvOn"
  | "tvOff"
  | "volume"
  | "nothing"
  | "auto"
  | "autoEnd"
  | "autoStop"
  | Scene;

const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n));
const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const isScene = (k: KeyId): k is Scene => k in scenes;
/** 21.5 -> « 21,5 » */
const decimal = (n: number) => n.toFixed(1).replace(".", ",");

/**
 * État et commandes de la démo, sur le principe du Touch Pure Flex :
 * une pression active la commande et la sélectionne ; les flèches règlent la fonction sélectionnée
 * (intensité, position des ombrages, température, volume). Scénarios et mode Auto en plus.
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
  /** Index du moment en cours du mode Auto, null hors mode Auto */
  const momentIndex = ref<number | null>(null);
  const outcome = ref<Outcome | null>(null);
  /** Le visiteur a interrompu le mode Auto */
  const tookOver = ref(false);
  /** Dernière touche pressée et compteur d'appuis : relance le rétroéclairage de la touche */
  const last = ref<KeyId | null>(null);
  const presses = ref(0);
  /** Ombrages en mouvement continu (pas de transition CSS pendant ce temps) */
  const adjusting = ref(false);
  /** Message bref de l'écran (scénario, mode Auto) */
  const flash = ref<string | null>(null);

  let frame = 0;
  let lastTick = 0;
  let speed = HOLD_SPEED;
  let direction = 1;
  let holding = false;
  let holdStart = 0;
  let repeat: ReturnType<typeof setTimeout> | undefined;
  let flashTimer: ReturnType<typeof setTimeout> | undefined;
  let autoTimer: ReturnType<typeof setTimeout> | undefined;

  const moment = computed(() => (momentIndex.value === null ? null : (demo.moments[momentIndex.value] ?? null)));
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

  function showFlash(text: string) {
    flash.value = text;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => (flash.value = null), FLASH_MS);
  }

  /** Arrête le mode Auto ; vrai s'il tournait */
  function stopAuto() {
    clearTimeout(autoTimer);
    const wasRunning = momentIndex.value !== null;
    momentIndex.value = null;
    return wasRunning;
  }

  function runMoment(i: number) {
    const m = demo.moments[i];
    if (!m) {
      momentIndex.value = null;
      outcome.value = "autoEnd";
      return;
    }
    momentIndex.value = i;
    apply(m.room);
    outcome.value = "auto";
    autoTimer = setTimeout(() => runMoment(i + 1), MOMENT_MS);
  }

  /** Toute commande manuelle interrompt le mode Auto et le scénario en cours */
  function takeHand(keepScene = false) {
    tookOver.value = stopAuto();
    if (!keepScene) activeScene.value = null;
  }

  // ——— Touches ———

  function press(key: KeyId) {
    stopShade();
    stopRepeat();
    last.value = key;
    presses.value += 1;

    if (key === "auto") {
      tookOver.value = false;
      activeScene.value = null;
      if (stopAuto()) outcome.value = "autoStop";
      else {
        showFlash(demo.matrix.auto);
        runMoment(0);
      }
      return;
    }

    takeHand(isScene(key));

    if (isScene(key)) {
      apply(scenes[key]);
      activeScene.value = key;
      outcome.value = key;
      showFlash(demo.matrix[key]);
      return;
    }

    selected.value = key;
    flash.value = null;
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
      case "musique":
        sound.value = sound.value === "music" ? "off" : "music";
        outcome.value = sound.value === "music" ? "musicOn" : "musicOff";
        break;
      case "tele":
        tv.value = !tv.value;
        if (!tv.value && sound.value === "film") sound.value = "off";
        outcome.value = tv.value ? "tvOn" : "tvOff";
        break;
    }
  }

  // ——— Flèches : réglage de la fonction sélectionnée ———

  /** Un pas de réglage ; faux si la fonction est éteinte */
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
      case "musique":
        if (sound.value === "off") return off();
        return changeVolume(sign);
      case "tele":
        if (!tv.value) return off();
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

  /** Doigt posé sur une flèche */
  function arrowDown(arrow: Arrow) {
    takeHand();
    flash.value = null;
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
  function arrowKey(arrow: Arrow) {
    takeHand();
    flash.value = null;
    if (selected.value === "ombrage") travelShade(arrow === "down" ? 1 : -1);
    else step(arrow);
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
  const climateLabel = computed(() => `${decimal(setpoint.value)} °C`);

  /** Écran à matrice LED : la valeur de la fonction sélectionnée */
  const display = computed(() => {
    if (adjusting.value || (selected.value === "ombrage" && !flash.value && !moment.value)) return `${shadePct.value}%`;
    if (flash.value) return flash.value;
    if (moment.value) return moment.value.time;
    const vol = `${demo.matrix.volume}${String(volume.value).padStart(2, " ")}`;
    switch (selected.value) {
      case "lumiere":
        return light.value === 0 ? demo.matrix.off : `${light.value}%`;
      case "climat":
        return `${decimal(setpoint.value)}°`;
      case "musique":
        return sound.value === "off" ? demo.matrix.off : vol;
      case "tele":
        return tv.value ? vol : demo.matrix.off;
      default:
        return "";
    }
  });

  /** État annoncé par chaque touche (aria-pressed) */
  const pressed = computed<Record<KeyId, boolean>>(() => ({
    lumiere: light.value > 0,
    ombrage: selected.value === "ombrage",
    climat: selected.value === "climat",
    musique: sound.value === "music",
    tele: tv.value,
    auto: moment.value !== null,
    cinema: activeScene.value === "cinema",
    nuit: activeScene.value === "nuit",
    depart: activeScene.value === "depart",
  }));

  const message = computed<{ head?: string; text: string; aside?: string }>(() => {
    const m = moment.value;
    if (m) return { head: `${m.time} · ${m.label}`, text: m.with, aside: m.without };
    const say = (text: string) => ({ text: tookOver.value ? `${demo.messages.takeOver} ${text}` : text });
    const msg = demo.messages;
    switch (outcome.value) {
      case null:
      case "auto":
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
      case "nothing": {
        const name = demo.keys.find((k) => k.id === selected.value)?.label ?? "";
        return say(fill(msg.nothingToAdjust, { name }));
      }
      default:
        return say(msg[outcome.value]);
    }
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    clearTimeout(repeat);
    clearTimeout(flashTimer);
    clearTimeout(autoTimer);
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
    press,
    arrowDown,
    arrowUp,
    arrowKey,
  };
}
