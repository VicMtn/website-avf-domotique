/**
 * Démo « pavé de verre » : un Loxone Touch Pure Flex et la pièce qu'il pilote.
 * Principe du vrai pavé : une pression active la commande et la sélectionne ;
 * les chevrons ↑ ↓ règlent ensuite la fonction sélectionnée.
 */

export type Sound = "off" | "music" | "film";

export interface RoomState {
  /** Intensité de la lumière, de 0 (éteinte) à 100 (vive) */
  light: number;
  /** Ombrages baissés, de 0 (ouverts) à 100 (fermés) */
  shade: number;
  sound: Sound;
  tv: boolean;
}

/** Touches du pavé, dans l'ordre de la grille 3 × 3 */
export type KeyId = "lumiere" | "ombrage" | "climat" | "musique" | "tele" | "auto" | "cinema" | "nuit" | "depart";
/** Fonctions que les chevrons savent régler */
export type Target = "lumiere" | "ombrage" | "climat" | "musique" | "tele";
export type Scene = "cinema" | "nuit" | "depart";
export type Finish = "anthracite" | "or" | "blanc-velours" | "blanc-signal";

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

/** Réglages des chevrons : pas, bornes et valeurs de départ */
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

/** Un scénario ne touche qu'à ce qu'il définit */
export const scenes: Record<Scene, Partial<RoomState>> = {
  cinema: { light: 20, shade: 100, sound: "film", tv: true },
  nuit: { light: 0, shade: 100, sound: "off", tv: false },
  depart: { light: 0, sound: "off", tv: false },
};

/** Pictogrammes gravés (tracés 24×24) */
export const keyIcons: Record<KeyId, string> = {
  lumiere: "M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v1h6v-1c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3",
  ombrage: "M4 3.5h16M5.5 3.5v14M18.5 3.5v14M5.5 7.5h13M5.5 11h13M5.5 14.5h13M5.5 17.5h13M12 17.5v3",
  climat: "M10 14.2V5a2 2 0 1 1 4 0v9.2a4 4 0 1 1-4 0zM12 10v6.5M17 6h3M17 9.5h2",
  musique:
    "M9 17.5v-12l10-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
  tele: "M3 5h18v12H3zM8 21h8M12 17v4",
  auto: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3M17.6 3.2V7h-3.8M12 8.2v4l2.6 1.6",
  cinema: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l6-3.5z",
  nuit: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  depart: "M14 3.5H6v17h8M10.5 12h10M17 8.5l3.5 3.5-3.5 3.5",
};

export const demo = {
  head: {
    eyebrow: "La démonstration",
    title: "Touchez un bouton : la maison répond.",
    lead: "Voici ce que vous verrez chez vous : un pavé de verre au mur, et la pièce qui suit.",
  },
  place: "Au mur",
  name: "Un pavé de verre, gravé pour vous",
  text: "Une pression active la fonction et la choisit ; les flèches la règlent. Vous choisissez les pictogrammes et ce que chacun commande.",
  hint: "Touchez Lumière pour allumer ou éteindre, puis les flèches pour tamiser. Touchez Ombrages, puis une flèche : un appui les envoie jusqu'au bout, le doigt maintenu les arrête où vous voulez. Ou touchez Auto, et la maison déroule sa journée toute seule.",
  note: "Illustration du Loxone Touch Pure Flex : verre trempé de 9 × 9 cm, pictogrammes gravés au laser et rétroéclairés, écran à matrice LED, trois LED d'état. Disposition, pictogrammes et textes au choix, jusqu'à douze touches.",
  padLabel: "Pavé de commande de démonstration, inspiré du Loxone Touch Pure Flex",
  /** Les quatre teintes du verre proposées par Loxone */
  finishes: [
    { id: "anthracite", label: "Anthracite" },
    { id: "or", label: "Or" },
    { id: "blanc-velours", label: "Blanc velours" },
    { id: "blanc-signal", label: "Blanc signal" },
  ] satisfies { id: Finish; label: string }[],
  finishLabel: "Finition du verre",
  sceneLabel:
    "Séjour dessiné : une baie vitrée et ses ombrages, un canapé, une télé, une barre de son et deux haut-parleurs. Il réagit aux touches du pavé.",
  /** Ce que l'écran à matrice LED affiche (5 caractères au plus) */
  matrix: { off: "OFF", cinema: "FILM", nuit: "NUIT", depart: "BYE", auto: "AUTO", volume: "VOL" },
  keys: [
    {
      id: "lumiere",
      label: "Lumière",
      name: "Lumière : allumer ou éteindre, puis régler l'intensité avec les flèches",
    },
    { id: "ombrage", label: "Ombrages", name: "Ombrages : choisir, puis monter ou descendre avec les flèches" },
    { id: "climat", label: "Climat", name: "Climat : choisir, puis régler la température avec les flèches" },
    { id: "musique", label: "Musique", name: "Musique : lancer ou arrêter, puis régler le volume avec les flèches" },
    { id: "tele", label: "Télé", name: "Télé : allumer ou éteindre, puis régler le volume avec les flèches" },
    { id: "auto", label: "Auto", name: "Mode Auto : la journée se déroule toute seule" },
    { id: "cinema", label: "Cinéma", name: "Scénario Cinéma" },
    { id: "nuit", label: "Nuit", name: "Scénario Nuit" },
    { id: "depart", label: "Départ", name: "Scénario Départ : tout s'éteint" },
  ] satisfies { id: KeyId; label: string; name: string }[],
  arrows: {
    up: "Flèche haut : augmenter ou monter la fonction choisie",
    down: "Flèche bas : diminuer ou descendre la fonction choisie",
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
      without: "Sans domotique : vous faites le tour de la maison, pièce par pièce.",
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
      without: "Sans domotique : vous rentrez dans une maison sombre.",
      room: { light: 100, shade: 0, sound: "music", tv: false },
    },
    {
      time: "22:45",
      hour: 22.75,
      label: "La nuit",
      with: "Une seule touche au chevet : tout s'éteint, les ombrages se ferment, la maison passe en mode nuit.",
      without: "Sans domotique : vous refaites le tour pour tout éteindre.",
      room: { light: 0, shade: 100, sound: "off", tv: false },
    },
  ] satisfies Moment[],
  messages: {
    lightOff: "La lumière s'éteint.",
    lightAt: "Lumière à {n} %. Les flèches la tamisent ou l'avivent.",
    shadesSelected: "Ombrages choisis : flèche bas pour les baisser, flèche haut pour les lever.",
    shadesOpen: "Les ombrages sont ouverts.",
    shadesClosed: "Les ombrages sont fermés.",
    shadesAt: "Les ombrages sont baissés à {n} %.",
    climate: "Consigne de température : {n}. Les flèches la règlent par demi-degré.",
    musicOn: "La musique démarre. Les flèches règlent le volume.",
    musicOff: "La musique s'arrête.",
    tvOn: "La télé s'allume. Les flèches règlent le volume.",
    tvOff: "La télé s'éteint.",
    volume: "Volume : {n} sur 10.",
    nothingToAdjust: "Touchez d'abord {name} pour l'allumer, puis réglez avec les flèches.",
    cinema:
      "Scénario Cinéma : la lumière se tamise, les ombrages se ferment, la télé s'allume et le son du film remplit la pièce.",
    nuit: "Scénario Nuit : tout s'éteint et les ombrages se ferment.",
    depart: "Scénario Départ : lumière, musique et télé s'éteignent d'une seule touche.",
    autoEnd: "Fin de la journée : deux touches en tout, la maison a fait le reste. Touchez Auto pour la revoir.",
    autoStop: "Mode Auto arrêté.",
    takeOver: "Vous reprenez la main.",
  },
  readout: { light: "Lumière", shades: "Ombrages", sound: "Son", tv: "Télé", climate: "Climat" },
  lightStates: { off: "Éteinte", dim: "Tamisée, {n} %", full: "Vive" },
  shadeStates: { open: "Ouverts", closed: "Fermés", partial: "Baissés à {n} %" },
  soundStates: { off: "À l'arrêt", music: "Musique, vol. {v}", film: "Son du film, vol. {v}" } satisfies Record<
    Sound,
    string
  >,
  tvStates: ["Éteinte", "Allumée"],
};
