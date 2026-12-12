/**
 * Démo « tout se fait seul, vous gardez la main ».
 * La pièce suit seule sa journée ; deux commandes Loxone permettent de reprendre la main :
 * le Touch Pure (l'interrupteur standard Loxone) et le Touch Pure Flex (pavé sur mesure).
 * Principe : une pression active la fonction ou le scénario ; les flèches règlent la fonction choisie.
 */

export type Sound = "off" | "music" | "tv" | "film";

export interface RoomState {
  /** Intensité de la lumière, de 0 (éteinte) à 100 (vive) */
  light: number;
  /** Ombrages baissés, de 0 (ouverts) à 100 (fermés) */
  shade: number;
  sound: Sound;
  tv: boolean;
}

/** Touches du Touch Pure Flex, dans l'ordre de la grille 3 × 3 */
export type KeyId = "lumiere" | "ombrage" | "climat" | "musique" | "tele" | "cinema" | "repas" | "nuit" | "depart";
/** Fonctions que les flèches savent régler */
export type Target = "lumiere" | "ombrage" | "climat" | "volume";
/** Scénarios prédéfinis : une pression règle toute la pièce */
export type Scene = "musique" | "tele" | "cinema" | "repas" | "nuit" | "depart";
export type ControlId = "pure" | "flex";
export type Finish = "anthracite" | "blanc-signal";

export interface Moment {
  time: string;
  /** Heure décimale, pour placer le soleil */
  hour: number;
  label: string;
  with: string;
  without: string;
  room: RoomState;
}

export const initialRoom: RoomState = { light: 100, shade: 0, sound: "off", tv: false };

/** Réglages des flèches : pas, bornes et valeurs de départ */
export const controls = {
  lightStep: 20,
  lightMin: 20,
  volumeStep: 1,
  volumeMax: 10,
  volume: 5,
  setpoint: 21.5,
  setpointStep: 0.5,
  setpointMin: 16,
  setpointMax: 26,
};

/** Ce que règle chaque scénario (un scénario ne touche qu'à ce qu'il définit) */
export const scenes: Record<Scene, Partial<RoomState>> = {
  musique: { light: 60, sound: "music", tv: false },
  tele: { light: 40, sound: "tv", tv: true },
  cinema: { light: 20, shade: 100, sound: "film", tv: true },
  repas: { light: 80, sound: "music", tv: false },
  nuit: { light: 0, shade: 100, sound: "off", tv: false },
  depart: { light: 0, sound: "off", tv: false },
};
/** Scénarios avec du son : les flèches règlent ensuite le volume */
export const soundScenes: Scene[] = ["musique", "tele", "cinema", "repas"];

/** Pictogrammes gravés (tracés 24×24) */
export const keyIcons: Record<KeyId, string> = {
  lumiere: "M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v1h6v-1c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3",
  ombrage: "M4 3.5h16M5.5 3.5v14M18.5 3.5v14M5.5 7.5h13M5.5 11h13M5.5 14.5h13M5.5 17.5h13M12 17.5v3",
  climat: "M10 14.2V5a2 2 0 1 1 4 0v9.2a4 4 0 1 1-4 0zM12 10v6.5M17 6h3M17 9.5h2",
  musique:
    "M9 17.5v-12l10-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
  tele: "M3 5h18v12H3zM8 21h8M12 17v4",
  cinema: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l6-3.5z",
  repas: "M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v5M16.5 21V3c-1.9 1.2-3 3.4-3 6v4h3",
  nuit: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  depart: "M14 3.5H6v17h8M10.5 12h10M17 8.5l3.5 3.5-3.5 3.5",
};

export const demo = {
  head: {
    eyebrow: "La démonstration",
    title: "Tout se fait seul. Vous gardez la main.",
    lead: "Regardez la pièce suivre sa journée toute seule. Ici un séjour, mais le principe est le même dans une boutique, un bureau ou une chambre d'hôtel : une pression au mur suffit pour reprendre la main.",
  },
  hint: "Sans rien toucher, la pièce suit sa journée. Pour reprendre la main, touchez une fonction ou un scénario. Le programme reprend ensuite de lui-même.",
  note: "Illustrations simplifiées des commandes Loxone. Ce ne sont que deux exemples\u00a0: disposition, pictogrammes, scénarios et textes se choisissent pièce par pièce, et l'application permet aussi tout piloter.",
  /** Les deux commandes Loxone de la démo : elles pilotent la même pièce et peuvent cohabiter */
  controls: {
    tablist: "Choisir une commande",
    tabs: [
      {
        id: "pure",
        label: "Touch Pure",
        tag: "Le standard Loxone",
        caption:
          "Cinq points tactiles, sans mode d'emploi\u00a0: la lumière au centre, les ombrages à gauche, la musique à droite. Un double clic au centre en quittant la pièce, et tout s'éteint.",
      },
      {
        id: "flex",
        label: "Touch Pure Flex",
        tag: "Sur mesure",
        caption:
          "Jusqu'à douze touches, pictogrammes et textes au choix, écran à matrice LED. Ici, trois fonctions à régler et six scénarios prédéfinis.",
      },
    ] satisfies { id: ControlId; label: string; tag: string; caption: string }[],
  },
  /** Légende du Touch Pure Flex : distingue fonctions et scénarios */
  legend: {
    functions: "Au-dessus du trait, les fonctions\u00a0: une pression, puis les flèches pour régler.",
    scenes: "En dessous, des scénarios prédéfinis\u00a0: une pression règle toute la pièce.",
  },
  pure: {
    label: "Interrupteur de démonstration, inspiré du Loxone Touch Pure",
    light: "Lumière\u00a0: allumer ou éteindre. Double clic\u00a0: tout éteindre dans la pièce",
    shadeUp: "Ombrages\u00a0: monter. Un appui\u00a0: jusqu'en haut. Doigt maintenu\u00a0: arrêt au relâchement",
    shadeDown: "Ombrages\u00a0: descendre. Un appui\u00a0: jusqu'en bas. Doigt maintenu\u00a0: arrêt au relâchement",
    volumeUp: "Musique\u00a0: lancer, puis monter le volume",
    volumeDown: "Musique\u00a0: baisser le volume",
  },
  padLabel: "Pavé de commande de démonstration, inspiré du Loxone Touch Pure Flex",
  /** Teintes du verre proposées dans la démo */
  finishes: [
    { id: "anthracite", label: "Anthracite" },
    { id: "blanc-signal", label: "Blanc" },
  ] satisfies { id: Finish; label: string }[],
  finishLabel: "Teinte du verre",
  sceneLabel:
    "Séjour dessiné\u00a0: une baie vitrée et ses ombrages, un canapé, une télé, une barre de son et deux haut-parleurs. Il réagit aux commandes.",
  /** Ce que l'écran à matrice LED affiche (5 caractères au plus) */
  matrix: {
    off: "OFF",
    volume: "VOL",
    musique: "MUSIC",
    tele: "TV",
    cinema: "FILM",
    repas: "REPAS",
    nuit: "NUIT",
    depart: "BYE",
  },
  keys: [
    {
      id: "lumiere",
      label: "Lumière",
      name: "Lumière\u00a0: allumer ou éteindre, puis régler l'intensité avec les flèches",
    },
    { id: "ombrage", label: "Ombrages", name: "Ombrages\u00a0: choisir, puis monter ou descendre avec les flèches" },
    { id: "climat", label: "Climat", name: "Climat\u00a0: choisir, puis régler la température avec les flèches" },
    {
      id: "musique",
      label: "Musique",
      name: "Scénario Musique\u00a0: lumière douce et votre playlist. Les flèches règlent le volume",
    },
    {
      id: "tele",
      label: "Télé",
      name: "Scénario Télé\u00a0: lumière tamisée et télé allumée. Les flèches règlent le volume",
    },
    { id: "cinema", label: "Cinéma", name: "Scénario Cinéma\u00a0: pénombre, ombrages fermés, télé et son du film" },
    { id: "repas", label: "Repas", name: "Scénario Repas\u00a0: lumière chaleureuse et musique douce" },
    { id: "nuit", label: "Nuit", name: "Scénario Nuit\u00a0: tout s'éteint et les ombrages se ferment" },
    { id: "depart", label: "Départ", name: "Scénario Départ\u00a0: lumière, musique et télé s'éteignent" },
  ] satisfies { id: KeyId; label: string; name: string }[],
  arrows: {
    up: "Flèche haut\u00a0: augmenter ou monter la fonction choisie",
    down: "Flèche bas\u00a0: diminuer ou descendre la fonction choisie",
  },
  moments: [
    {
      time: "06:45",
      hour: 6.75,
      label: "Le matin",
      with: "Les ombrages s'ouvrent avec le jour, la lumière monte en douceur et la musique démarre.",
      without: "Sans domotique : vous ouvrez les ombrages un à un.",
      room: { light: 40, shade: 0, sound: "music", tv: false },
    },
    {
      time: "07:50",
      hour: 7.83,
      label: "Le départ",
      with: "Vous partez. Une seule touche près de la porte : tout s'éteint.",
      without: "Sans domotique : vous faites le tour des pièces, une à une.",
      room: { light: 0, shade: 0, sound: "off", tv: false },
    },
    {
      time: "13:30",
      hour: 13.5,
      label: "En plein soleil",
      with: "Les ombrages se baissent côté soleil : la pièce reste fraîche.",
      without: "Sans domotique : le soleil chauffe la pièce tout l'après-midi.",
      room: { light: 0, shade: 70, sound: "off", tv: false },
    },
    {
      time: "18:15",
      hour: 18.25,
      label: "Le retour",
      with: "La lumière s'allume à votre arrivée et la musique reprend.",
      without: "Sans domotique : vous arrivez dans le noir.",
      room: { light: 100, shade: 0, sound: "music", tv: false },
    },
    {
      time: "22:45",
      hour: 22.75,
      label: "La nuit",
      with: "Une seule touche au chevet : tout s'éteint, les ombrages se ferment, tout passe en mode nuit.",
      without: "Sans domotique : vous refaites le tour pour tout éteindre.",
      room: { light: 0, shade: 100, sound: "off", tv: false },
    },
  ] satisfies Moment[],
  messages: {
    lightOff: "La lumière s'éteint.",
    lightAt: "Lumière à {n}\u00a0%. Les flèches la tamisent ou l'avivent.",
    shadesSelected: "Ombrages choisis\u00a0: flèche bas pour les baisser, flèche haut pour les lever.",
    shadesOpen: "Les ombrages sont ouverts.",
    shadesClosed: "Les ombrages sont fermés.",
    shadesAt: "Les ombrages sont baissés à {n}\u00a0%.",
    climate: "Consigne de température\u00a0: {n}. Les flèches la règlent par demi-degré.",
    volume: "Volume\u00a0: {n} sur 10.",
    lightIsOff: "La lumière est éteinte\u00a0: touchez Lumière pour l'allumer, puis réglez avec les flèches.",
    nothingToAdjust: "Rien ne joue pour l'instant\u00a0: lancez d'abord la musique ou la télé.",
    sceneOff: "Scénario {name} arrêté.",
    musique:
      "Scénario Musique\u00a0: la lumière se fait douce et votre playlist démarre. Les flèches règlent le volume.",
    tele: "Scénario Télé\u00a0: la lumière se tamise et la télé s'allume. Les flèches règlent le volume.",
    cinema: "Scénario Cinéma\u00a0: pénombre, ombrages fermés, la télé s'allume et le son du film remplit la pièce.",
    repas: "Scénario Repas\u00a0: lumière chaleureuse sur la table et musique douce.",
    nuit: "Scénario Nuit\u00a0: tout s'éteint et les ombrages se ferment.",
    depart: "Scénario Départ\u00a0: lumière, musique et télé s'éteignent d'une seule touche.",
    takeOver: "Vous reprenez la main.",
    resume: "Le programme reprend à {time}\u00a0: {label}.",
  },
  /** Frise de la journée automatique, sous la pièce */
  day: {
    title: "La journée, sans rien toucher",
    pause: "Mettre la journée automatique en pause",
    play: "Reprendre la journée automatique",
    goTo: "Voir le moment\u00a0: {time}, {label}",
  },
  readout: { light: "Lumière", shades: "Ombrages", sound: "Son", tv: "Télé", climate: "Climat" },
  lightStates: { off: "Éteinte", dim: "Tamisée, {n} %", full: "Vive" },
  shadeStates: { open: "Ouverts", closed: "Fermés", partial: "Baissés à {n} %" },
  soundStates: {
    off: "À l'arrêt",
    music: "Musique, vol. {v}",
    tv: "Télé, vol. {v}",
    film: "Son du film, vol. {v}",
  } satisfies Record<Sound, string>,
  tvStates: ["Éteinte", "Allumée"],
};
