/**
 * Section « L'application » : le bâtiment tourne seul, l'application permet de voir et d'intervenir partout.
 * Faits repris de la page de l'application Loxone (loxone.com, « LOXONE App »).
 */

export const appHead = {
  eyebrow: "L'application",
  title: "Votre bâtiment, dans votre poche.",
  lead: "Tout fonctionne seul. L'application vous laisse voir ce qui se passe et intervenir à tout moment, sur place comme à distance.",
};

export const appFeatures = [
  { title: "Lumière", text: "Une ambiance en un geste : détente, repas, lecture." },
  { title: "Ombrages", text: "Automatiques, mais vous pouvez les reprendre à tout moment." },
  { title: "Alarme et sécurité", text: "Activée d'un geste, et une alerte immédiate où que vous soyez." },
  { title: "Portier", text: "Voyez qui sonne et ouvrez, même en voyage." },
  { title: "Énergie", text: "Production solaire, consommation et statistiques, en direct." },
  { title: "Température et musique", text: "Le confort de chaque pièce et votre playlist au même endroit." },
];

export const appFacts = [
  "Gratuite, mises à jour comprises",
  "Téléphone, tablette, ordinateur, montre et voiture",
  "Notifications quand vous le décidez : sonnette, alarme, fuite d'eau",
];

export const appTry = {
  text: "Envie de l'essayer ? Loxone propose une installation de démonstration à piloter depuis l'application.",
  link: { label: "Essayer l'application Loxone", href: "https://www.loxone.com/int/products/software/apps/" },
};

/** Écran de l'application (illustration interactive) */
export const appScreen = {
  label: "Illustration interactive de l'application Loxone, avec une installation de démonstration",
  home: "Maison",
  weather: "5°",
  news: "Actualités",
  favourites: "Favoris · Maison",
  rooms: { outside: "Extérieur", central: "Central", living: "Séjour", entrance: "Entrée" },
  alarm: { title: "Alarme", on: "Activée", off: "Désactivée", toggle: "Activer ou désactiver l'alarme" },
  energy: { title: "1,8 kW", text: "Production solaire" },
  music: {
    track: "Matin tranquille",
    artist: "Votre playlist du matin",
    play: "Lecture ou pause",
    previous: "Morceau précédent",
    next: "Morceau suivant",
    less: "Baisser le volume",
    more: "Monter le volume",
  },
  light: {
    moods: ["Éteinte", "Lumineux", "Détente", "Repas"],
    mood: "Ambiance",
    change: "Changer d'ambiance",
    toggle: "Allumer ou éteindre",
  },
  shades: {
    title: "Ombrages",
    auto: "Automatique",
    manual: "Manuel, baissés à {n} %",
    up: "Monter les ombrages",
    down: "Descendre les ombrages",
  },
  climate: { text: "Confort", less: "Baisser la consigne", more: "Monter la consigne" },
  door: { title: "Porte d'entrée", locked: "Verrouillée", open: "Ouverte", action: "Ouvrir la porte d'entrée" },
  note: "Illustration : écrans et textes simplifiés.",
};
