/**
 * Démo « pavé de verre » : un pavé de commande Loxone (Touch Pure Flex) et la pièce qu'il pilote.
 * Textes, états de la pièce, scénarios et journée du mode Auto.
 */

/** 0 éteinte · 1 vive · 2 tamisée */
export type LightLevel = 0 | 1 | 2;
export type Sound = "off" | "music" | "film";

export interface RoomState {
  light: LightLevel;
  /** Ombrages baissés, de 0 (ouverts) à 100 (fermés) */
  shade: number;
  sound: Sound;
  tv: boolean;
}

export type KeyId = "lumiere" | "musique" | "tele" | "auto" | "cinema" | "nuit";
export type Scenario = "cinema" | "nuit";
export type Finish = "anthracite" | "or" | "blanc-velours" | "blanc-signal";

export interface Moment {
  time: string;
  /** Heure décimale, pour placer le soleil */
  hour: number;
  short: string;
  label: string;
  with: string;
  without: string;
  room: RoomState;
}

export const initialRoom: RoomState = { light: 1, shade: 0, sound: "off", tv: false };

export const scenarios: Record<Scenario, RoomState> = {
  cinema: { light: 2, shade: 100, sound: "film", tv: true },
  nuit: { light: 0, shade: 100, sound: "off", tv: false },
};

/** Pictogrammes gravés (tracés 24×24) */
export const keyIcons: Record<KeyId, string> = {
  lumiere: "M12 3a6 6 0 0 0-3.6 10.8c.4.3.6.8.6 1.2v1h6v-1c0-.4.2-.9.6-1.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3",
  musique:
    "M9 17.5v-12l10-2v12M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
  tele: "M3 5h18v12H3zM8 21h8M12 17v4",
  auto: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3M17.6 3.2V7h-3.8M12 8.2v4l2.6 1.6",
  cinema: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l6-3.5z",
  nuit: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
};

export const demo = {
  head: {
    eyebrow: "La démonstration",
    title: "Touchez un bouton : la maison répond.",
    lead: "Voici ce que vous verrez chez vous : un pavé de verre au mur, et la pièce qui suit.",
  },
  place: "Au mur",
  name: "Un pavé de verre, gravé pour vous",
  text: "Vous choisissez les pictogrammes et ce que chacun commande : une lampe, la musique, un scénario.",
  hint: "Touchez Auto : la maison déroule sa journée toute seule. Ou prenez la main : un appui sur une flèche envoie les ombrages jusqu'au bout, le doigt maintenu les arrête où vous voulez.",
  note: "Illustration du Loxone Touch Pure Flex : verre trempé de 9 × 9 cm, pictogrammes gravés au laser et rétroéclairés, écran à matrice LED, trois LED d'état. Disposition, pictogrammes et textes au choix, jusqu'à douze touches.",
  padLabel: "Pavé de commande de démonstration, inspiré du Loxone Touch Pure Flex",
  /** Finitions proposées par Loxone pour la démo (le verre existe aussi en d'autres teintes) */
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
  /** Écran à matrice LED : température au repos, puis l'état de la touche touchée */
  display: "21,5°",
  matrix: { on: "ON", off: "OFF", film: "FILM", night: "NUIT", auto: "AUTO" },
  keys: [
    { id: "lumiere", label: "Lumière", name: "Lumière : changer d'ambiance" },
    { id: "musique", label: "Musique", name: "Musique : lancer ou arrêter" },
    { id: "tele", label: "Télé", name: "Télé : allumer ou éteindre" },
    { id: "auto", label: "Auto", name: "Mode Auto : la journée se déroule toute seule" },
    { id: "cinema", label: "Cinéma", name: "Scénario Cinéma" },
    { id: "nuit", label: "Nuit", name: "Scénario Nuit" },
  ] satisfies { id: KeyId; label: string; name: string }[],
  shades: {
    up: "Monter les ombrages. Un appui : jusqu'en haut. Doigt maintenu : ils s'arrêtent quand vous relâchez",
    down: "Descendre les ombrages. Un appui : jusqu'en bas. Doigt maintenu : ils s'arrêtent quand vous relâchez",
  },
  moments: [
    {
      time: "06:45",
      hour: 6.75,
      short: "Matin",
      label: "Le matin",
      with: "Les ombrages s'ouvrent avec le jour, la lumière monte en douceur et la musique démarre.",
      without: "Sans domotique : vous ouvrez les ombrages un à un.",
      room: { light: 2, shade: 0, sound: "music", tv: false },
    },
    {
      time: "07:50",
      hour: 7.83,
      short: "Départ",
      label: "Le départ",
      with: "Vous partez. Une seule touche près de la porte : tout s'éteint.",
      without: "Sans domotique : vous faites le tour de la maison, pièce par pièce.",
      room: { light: 0, shade: 0, sound: "off", tv: false },
    },
    {
      time: "13:30",
      hour: 13.5,
      short: "Soleil",
      label: "En plein soleil",
      with: "Les ombrages se baissent côté soleil : la pièce reste fraîche.",
      without: "Sans domotique : le soleil chauffe la pièce tout l'après-midi.",
      room: { light: 0, shade: 70, sound: "off", tv: false },
    },
    {
      time: "18:15",
      hour: 18.25,
      short: "Retour",
      label: "Le retour",
      with: "La lumière s'allume à votre arrivée et la musique reprend.",
      without: "Sans domotique : vous rentrez dans une maison sombre.",
      room: { light: 1, shade: 0, sound: "music", tv: false },
    },
    {
      time: "22:45",
      hour: 22.75,
      short: "Nuit",
      label: "La nuit",
      with: "Une seule touche au chevet : tout s'éteint, les ombrages se ferment, la maison passe en mode nuit.",
      without: "Sans domotique : vous refaites le tour pour tout éteindre.",
      room: { light: 0, shade: 100, sound: "off", tv: false },
    },
  ] satisfies Moment[],
  messages: {
    light: ["La lumière s'éteint.", "La lumière passe en vif.", "La lumière se tamise."],
    musicOn: "La musique démarre.",
    musicOff: "La musique s'arrête.",
    tvOn: "La télé s'allume.",
    tvOff: "La télé s'éteint.",
    shadesOpen: "Les ombrages sont ouverts.",
    shadesClosed: "Les ombrages sont fermés.",
    shadesAt: "Les ombrages sont baissés à {n} %.",
    cinema:
      "Scénario Cinéma : la lumière se tamise, les ombrages se ferment, la télé s'allume et le son du film remplit la pièce.",
    nuit: "Scénario Nuit : tout s'éteint et les ombrages se ferment.",
    autoEnd: "Fin de la journée : deux touches en tout, la maison a fait le reste. Touchez Auto pour la revoir.",
    autoStop: "Mode Auto arrêté.",
    takeOver: "Vous reprenez la main.",
  },
  readout: { light: "Lumière", shades: "Ombrages", sound: "Haut-parleurs", tv: "Télé" },
  lightStates: ["Éteinte", "Vive", "Tamisée"],
  shadeStates: { open: "Ouverts", closed: "Fermés", partial: "Baissés à {n} %" },
  soundStates: { off: "À l'arrêt", music: "Musique", film: "Son du film" } satisfies Record<Sound, string>,
  tvStates: ["Éteinte", "Allumée"],
};
