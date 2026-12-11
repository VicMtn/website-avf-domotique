// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";
import { mount } from "@vue/test-utils";
import { demo } from "@/content/demo";
import { useRoomDemo } from "./useRoomDemo";

function setup() {
  let api!: ReturnType<typeof useRoomDemo>;
  const w = mount(
    defineComponent({
      setup() {
        api = useRoomDemo();
        return () => null;
      },
    }),
  );
  return { api, w };
}

describe("useRoomDemo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
  });
  afterEach(() => vi.useRealTimers());

  it("parcourt les ambiances lumineuses : vive, tamisée, éteinte", () => {
    const { api } = setup();
    expect(api.light.value).toBe(1);
    api.press("lumiere");
    expect(api.light.value).toBe(2);
    expect(api.message.value.text).toBe(demo.messages.light[2]);
    api.press("lumiere");
    expect(api.light.value).toBe(0);
    api.press("lumiere");
    expect(api.light.value).toBe(1);
  });

  it("applique le scénario Cinéma et le reconnaît", () => {
    const { api } = setup();
    api.press("cinema");
    expect(api.tv.value).toBe(true);
    expect(api.sound.value).toBe("film");
    expect(api.shadePct.value).toBe(100);
    expect(api.film.value).toBe(true);
    expect(api.scenario.value).toBe("cinema");
  });

  it("coupe le son du film quand la télé s'éteint", () => {
    const { api } = setup();
    api.press("cinema");
    api.press("tele");
    expect(api.tv.value).toBe(false);
    expect(api.sound.value).toBe("off");
    expect(api.scenario.value).toBeNull();
  });

  it("déroule la journée du mode Auto puis s'arrête", () => {
    const { api } = setup();
    api.press("auto");
    expect(api.moment.value?.label).toBe(demo.moments[0]!.label);
    expect(api.message.value.head).toContain(demo.moments[0]!.time);
    vi.advanceTimersByTime(4200 * 2);
    expect(api.moment.value?.label).toBe(demo.moments[2]!.label);
    expect(api.shadePct.value).toBe(70);
    vi.advanceTimersByTime(4200 * 3);
    expect(api.moment.value).toBeNull();
    expect(api.message.value.text).toBe(demo.messages.autoEnd);
  });

  it("signale la reprise en main quand une touche interrompt le mode Auto", () => {
    const { api } = setup();
    api.press("auto");
    api.press("musique");
    expect(api.moment.value).toBeNull();
    expect(api.message.value.text.startsWith(demo.messages.takeOver)).toBe(true);
  });

  it("règle les ombrages au clavier, bornés entre 0 et 100", () => {
    const { api } = setup();
    api.nudgeShade(20);
    expect(api.shadePct.value).toBe(20);
    expect(api.shadeLabel.value).toBe(demo.shadeStates.partial.replace("{n}", "20"));
    api.nudgeShade(100);
    expect(api.shadePct.value).toBe(100);
    expect(api.message.value.text).toBe(demo.messages.shadesClosed);
    api.nudgeShade(-100);
    expect(api.shadePct.value).toBe(0);
  });

  it("envoie les ombrages en butée d'un appui (mouvement réduit : instantané)", () => {
    const { api } = setup();
    api.travelShade(1);
    expect(api.shadePct.value).toBe(100);
    api.travelShade(-1);
    expect(api.shadePct.value).toBe(0);
  });
});
