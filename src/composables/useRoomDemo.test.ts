// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";
import { mount } from "@vue/test-utils";
import { controls, demo } from "@/content/demo";
import { MOMENT_MS, RESUME_MS, useRoomDemo } from "./useRoomDemo";

function setup() {
  let api!: ReturnType<typeof useRoomDemo>;
  mount(
    defineComponent({
      setup() {
        api = useRoomDemo();
        return () => null;
      },
    }),
  );
  return api;
}

/** Appui bref sur un chevron, comme au clavier */
const tap = (api: ReturnType<typeof useRoomDemo>, arrow: "up" | "down") => api.arrowKey(arrow);

describe("useRoomDemo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Moins d'animations : les ombrages vont directement en butée
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
  });
  afterEach(() => vi.useRealTimers());

  it("allume et éteint la lumière d'une pression, puis la règle avec les chevrons", () => {
    const api = setup();
    // Premier moment de la journée : lumière tamisée à 40 %
    expect(api.light.value).toBe(40);
    api.press("lumiere");
    expect(api.light.value).toBe(0);
    expect(api.display.value).toBe(demo.matrix.off);
    api.press("lumiere");
    expect(api.light.value).toBe(40);
    tap(api, "up");
    tap(api, "up");
    expect(api.light.value).toBe(40 + 2 * controls.lightStep);
    expect(api.display.value).toBe("80%");
    // Éteinte puis rallumée : retrouve l'intensité choisie
    api.press("lumiere");
    api.press("lumiere");
    expect(api.light.value).toBe(80);
    // Quelques secondes plus tard, l'écran revient à l'heure
    vi.advanceTimersByTime(5000);
    expect(api.display.value).toBe(demo.moments[0]!.time);
  });

  it("ne tamise pas une lumière éteinte et le dit", () => {
    const api = setup();
    api.press("lumiere");
    tap(api, "up");
    expect(api.light.value).toBe(0);
    expect(api.message.value.text).toContain("Lumière");
  });

  it("sélectionne les ombrages, puis les baisse et les lève avec les chevrons", () => {
    const api = setup();
    api.press("ombrage");
    expect(api.selected.value).toBe("ombrage");
    expect(api.shadePct.value).toBe(0);
    expect(api.message.value.text).toBe(demo.messages.shadesSelected);
    tap(api, "down");
    expect(api.shadePct.value).toBe(100);
    expect(api.display.value).toBe("100%");
    expect(api.message.value.text).toBe(demo.messages.shadesClosed);
    tap(api, "up");
    expect(api.shadePct.value).toBe(0);
    expect(api.shadeLabel.value).toBe(demo.shadeStates.open);
  });

  it("règle la consigne de température par demi-degré, dans les bornes", () => {
    const api = setup();
    api.press("climat");
    tap(api, "up");
    expect(api.setpoint.value).toBe(controls.setpoint + controls.setpointStep);
    expect(api.display.value).toBe("22,0°");
    for (let i = 0; i < 40; i++) tap(api, "up");
    expect(api.setpoint.value).toBe(controls.setpointMax);
  });

  it("lance un scénario son d'une pression, règle son volume avec les flèches, l'arrête d'une seconde pression", () => {
    const api = setup();
    api.press("musique");
    expect(api.pressed.value.musique).toBe(true);
    expect(api.light.value).toBe(60);
    expect(api.sound.value).toBe("music");
    expect(api.display.value).toBe(demo.matrix.musique);
    tap(api, "up");
    expect(api.volume.value).toBe(controls.volume + 1);
    expect(api.display.value).toContain(demo.matrix.volume);
    api.press("musique");
    expect(api.sound.value).toBe("off");
    expect(api.pressed.value.musique).toBe(false);
    // Plus rien ne joue : les flèches n'ont rien à régler
    tap(api, "up");
    expect(api.message.value.text).toBe(demo.messages.nothingToAdjust);
  });

  it("applique un scénario prédéfini qui règle toute la pièce", () => {
    const api = setup();
    api.press("ombrage");
    api.press("cinema");
    expect(api.tv.value).toBe(true);
    expect(api.film.value).toBe(true);
    expect(api.light.value).toBe(20);
    expect(api.shadePct.value).toBe(100);
    expect(api.pressed.value.cinema).toBe(true);
    expect(api.display.value).toBe(demo.matrix.cinema);
    // Un autre scénario prend le relais
    api.press("tele");
    expect(api.pressed.value.cinema).toBe(false);
    expect(api.pressed.value.tele).toBe(true);
    expect(api.sound.value).toBe("tv");
    // Une fonction manuelle met fin au scénario
    api.press("lumiere");
    expect(api.pressed.value.tele).toBe(false);
  });

  it("accepte les commandes qui visent directement une fonction (Touch Pure)", () => {
    const api = setup();
    // Flèche bas des ombrages, sans sélection préalable
    api.arrowKey("down", "ombrage");
    expect(api.shadePct.value).toBe(100);
    expect(api.selected.value).toBe("ombrage");
    // « − » du volume (le matin, la musique joue), puis arrêt des ombrages
    api.arrowKey("down", "volume");
    expect(api.volume.value).toBe(controls.volume - 1);
    api.stopShades();
    expect(api.message.value.text).toBe(demo.messages.shadesClosed);
  });

  it("suit seule la journée, en boucle, sans rien toucher", () => {
    const api = setup();
    expect(api.moment.value.label).toBe(demo.moments[0]!.label);
    expect(api.display.value).toBe(demo.moments[0]!.time);
    api.play();
    vi.advanceTimersByTime(MOMENT_MS * 2);
    expect(api.moment.value.label).toBe(demo.moments[2]!.label);
    expect(api.shadePct.value).toBe(70);
    vi.advanceTimersByTime(MOMENT_MS * 3);
    expect(api.momentIndex.value).toBe(0);
    api.pause();
    vi.advanceTimersByTime(MOMENT_MS * 2);
    expect(api.momentIndex.value).toBe(0);
  });

  it("après une reprise en main, reprend son programme au moment suivant", () => {
    const api = setup();
    api.play();
    api.press("musique");
    expect(api.overridden.value).toBe(true);
    expect(api.message.value.head).toBe(demo.messages.takeOver);
    expect(api.message.value.aside).toContain(demo.moments[1]!.time);
    // Pas de changement de moment pendant la reprise en main
    vi.advanceTimersByTime(RESUME_MS - 100);
    expect(api.momentIndex.value).toBe(0);
    vi.advanceTimersByTime(200);
    expect(api.momentIndex.value).toBe(1);
    expect(api.overridden.value).toBe(false);
  });

  it("laisse choisir un moment dans la frise", () => {
    const api = setup();
    api.goTo(4);
    expect(api.moment.value.label).toBe(demo.moments[4]!.label);
    expect(api.shadePct.value).toBe(100);
  });
});
