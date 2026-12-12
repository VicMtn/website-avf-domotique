// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";
import { mount } from "@vue/test-utils";
import { controls, demo } from "@/content/demo";
import { useRoomDemo } from "./useRoomDemo";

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

  it("allume et éteint la lumière d'une pression, puis la tamise avec les chevrons", () => {
    const api = setup();
    expect(api.light.value).toBe(100);
    api.press("lumiere");
    expect(api.light.value).toBe(0);
    expect(api.display.value).toBe(demo.matrix.off);
    api.press("lumiere");
    expect(api.light.value).toBe(100);
    tap(api, "down");
    tap(api, "down");
    expect(api.light.value).toBe(100 - 2 * controls.lightStep);
    expect(api.display.value).toBe("60%");
    // Éteinte puis rallumée : retrouve l'intensité choisie
    api.press("lumiere");
    api.press("lumiere");
    expect(api.light.value).toBe(60);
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

  it("lance la musique d'une pression et règle son volume avec les chevrons", () => {
    const api = setup();
    api.press("musique");
    expect(api.sound.value).toBe("music");
    tap(api, "up");
    expect(api.volume.value).toBe(controls.volume + 1);
    expect(api.display.value).toContain(demo.matrix.volume);
    api.press("musique");
    expect(api.sound.value).toBe("off");
  });

  it("applique un scénario sans changer la fonction sélectionnée", () => {
    const api = setup();
    api.press("ombrage");
    api.press("cinema");
    expect(api.tv.value).toBe(true);
    expect(api.film.value).toBe(true);
    expect(api.light.value).toBe(20);
    expect(api.pressed.value.cinema).toBe(true);
    expect(api.selected.value).toBe("ombrage");
    expect(api.display.value).toBe(demo.matrix.cinema);
    // Une commande manuelle met fin au scénario
    api.press("tele");
    expect(api.pressed.value.cinema).toBe(false);
    expect(api.sound.value).toBe("off");
  });

  it("déroule la journée du mode Auto, puis s'arrête", () => {
    const api = setup();
    api.press("auto");
    expect(api.moment.value?.label).toBe(demo.moments[0]!.label);
    vi.advanceTimersByTime(4200 * 2);
    expect(api.moment.value?.label).toBe(demo.moments[2]!.label);
    expect(api.shadePct.value).toBe(70);
    vi.advanceTimersByTime(4200 * 3);
    expect(api.moment.value).toBeNull();
    expect(api.message.value.text).toBe(demo.messages.autoEnd);
  });

  it("signale la reprise en main quand une commande interrompt le mode Auto", () => {
    const api = setup();
    api.press("auto");
    api.press("musique");
    expect(api.moment.value).toBeNull();
    expect(api.message.value.text.startsWith(demo.messages.takeOver)).toBe(true);
  });
});
