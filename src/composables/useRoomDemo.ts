import { computed, onBeforeUnmount, ref } from "vue";
import {
  demo,
  initialRoom,
  scenarios,
  type KeyId,
  type LightLevel,
  type RoomState,
  type Scenario,
  type Sound,
} from "@/content/demo";

/** Vitesse des ombrages, en % par seconde : doigt maintenu, puis course complète après un appui */
const HOLD_SPEED = 45;
const TRAVEL_SPEED = 75;
/** En dessous, un appui sur une flèche est un « tap » : course complète */
const TAP_MS = 300;
/** Durée d'affichage de la position des ombrages sur l'écran du pavé */
const POSITION_MS = 1600;
/** Durée de chaque moment du mode Auto */
const MOMENT_MS = 4200;

type Outcome =
  "auto" | "autoEnd" | "autoStop" | "light" | "shades" | "musicOn" | "musicOff" | "tvOn" | "tvOff" | Scenario;

const clamp = (n: number) => Math.min(100, Math.max(0, n));
const fill = (text: string, n: number) => text.replace("{n}", String(n));
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** État et commandes de la démo : touches, ombrages (appui, maintien, curseur, clavier) et mode Auto */
export function useRoomDemo() {
  const light = ref<LightLevel>(initialRoom.light);
  const shade = ref(initialRoom.shade);
  const sound = ref<Sound>(initialRoom.sound);
  const tv = ref(initialRoom.tv);

  /** Index du moment en cours du mode Auto, null hors mode Auto */
  const momentIndex = ref<number | null>(null);
  const outcome = ref<Outcome | null>(null);
  /** Le visiteur a interrompu le mode Auto */
  const tookOver = ref(false);
  /** Dernière touche pressée et compteur d'appuis : relance l'effet lumineux de la touche */
  const last = ref<KeyId | null>(null);
  const presses = ref(0);
  /** Ombrages en mouvement continu (pas de transition CSS pendant ce temps) */
  const adjusting = ref(false);
  /** L'écran du pavé affiche la position des ombrages */
  const showPosition = ref(false);

  let frame = 0;
  let lastTick = 0;
  let speed = HOLD_SPEED;
  let direction = 1;
  let holding = false;
  let holdStart = 0;
  let positionTimer: ReturnType<typeof setTimeout> | undefined;
  let autoTimer: ReturnType<typeof setTimeout> | undefined;

  const moment = computed(() => (momentIndex.value === null ? null : (demo.moments[momentIndex.value] ?? null)));
  const film = computed(() => tv.value && sound.value === "film");
  const shadePct = computed(() => Math.round(shade.value));

  /** Scénario reconnu dans l'état actuel (allume la touche correspondante) */
  const scenario = computed<Scenario | null>(() => {
    if (momentIndex.value !== null) return null;
    const match = (Object.keys(scenarios) as Scenario[]).find((id) => {
      const s = scenarios[id];
      return s.light === light.value && s.shade === shadePct.value && s.sound === sound.value && s.tv === tv.value;
    });
    return match ?? null;
  });

  function apply(state: RoomState) {
    light.value = state.light;
    shade.value = state.shade;
    sound.value = state.sound;
    tv.value = state.tv;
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

  function press(key: KeyId) {
    if (key === "auto" || key === "cinema" || key === "nuit") stopShade();
    const wasAuto = stopAuto();
    showPosition.value = false;
    last.value = key;
    presses.value += 1;
    tookOver.value = wasAuto && key !== "auto";

    switch (key) {
      case "auto":
        if (wasAuto) outcome.value = "autoStop";
        else runMoment(0);
        break;
      case "lumiere":
        light.value = light.value === 1 ? 2 : light.value === 2 ? 0 : 1;
        outcome.value = "light";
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
      default:
        apply(scenarios[key]);
        outcome.value = key;
    }
  }

  /** Toute action sur les ombrages reprend la main sur le mode Auto */
  function touchShades() {
    tookOver.value = stopAuto();
    last.value = null;
    outcome.value = "shades";
  }

  function flashPosition() {
    showPosition.value = true;
    clearTimeout(positionTimer);
    positionTimer = setTimeout(() => (showPosition.value = false), POSITION_MS);
  }

  function animate() {
    cancelAnimationFrame(frame);
    adjusting.value = true;
    lastTick = performance.now();
    const step = (now: number) => {
      shade.value = clamp(shade.value + (direction * speed * (now - lastTick)) / 1000);
      lastTick = now;
      flashPosition();
      if (shade.value <= 0 || shade.value >= 100) return stopShade();
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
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
    if (reducedMotion()) {
      stopShade();
      shade.value = direction > 0 ? 100 : 0;
      flashPosition();
    } else {
      animate();
    }
  }

  /** Flèche activée au clavier (Entrée, Espace) : course complète */
  function travelShade(dir: 1 | -1) {
    touchShades();
    holding = false;
    direction = dir;
    travel();
  }

  /** Doigt posé sur une flèche : les ombrages bougent tant qu'il reste appuyé */
  function holdShade(dir: 1 | -1) {
    touchShades();
    holding = true;
    holdStart = performance.now();
    direction = dir;
    speed = HOLD_SPEED;
    shade.value = clamp(shade.value + dir * 2);
    flashPosition();
    animate();
  }

  /** Doigt relevé : un appui bref lance la course complète, sinon les ombrages s'arrêtent */
  function releaseShade(lifted: boolean) {
    if (holding) {
      holding = false;
      if (lifted && frame && performance.now() - holdStart < TAP_MS) travel();
      else stopShade();
    } else if (!frame) {
      stopShade();
    }
  }

  /** Curseur glissé ou touché : position directe */
  function setShade(pct: number) {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!adjusting.value) touchShades();
    adjusting.value = true;
    shade.value = clamp(pct);
    flashPosition();
  }

  /** Curseur au clavier : pas de 5 %, 20 % ou butée */
  function nudgeShade(delta: number) {
    stopShade();
    touchShades();
    shade.value = clamp(Math.round(shade.value) + delta);
    flashPosition();
  }

  /** Texte de la zone d'annonce, lu par les lecteurs d'écran */
  const message = computed<{ head?: string; text: string; aside?: string }>(() => {
    const m = moment.value;
    if (m) return { head: `${m.time} · ${m.label}`, text: m.with, aside: m.without };
    const say = (text: string) => ({ text: tookOver.value ? `${demo.messages.takeOver} ${text}` : text });
    const o = outcome.value;
    if (!o || o === "auto") return { text: demo.hint };
    if (o === "light") return say(demo.messages.light[light.value] ?? "");
    if (o === "shades") {
      const p = shadePct.value;
      return say(
        p === 0 ? demo.messages.shadesOpen : p === 100 ? demo.messages.shadesClosed : fill(demo.messages.shadesAt, p),
      );
    }
    return say(demo.messages[o]);
  });

  const shadeLabel = computed(() => {
    const p = shadePct.value;
    return p === 0 ? demo.shadeStates.open : p === 100 ? demo.shadeStates.closed : fill(demo.shadeStates.partial, p);
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    clearTimeout(positionTimer);
    clearTimeout(autoTimer);
  });

  return {
    light,
    shade,
    shadePct,
    shadeLabel,
    sound,
    tv,
    film,
    scenario,
    moment,
    last,
    presses,
    adjusting,
    showPosition,
    message,
    press,
    holdShade,
    releaseShade,
    travelShade,
    setShade,
    nudgeShade,
  };
}
