/** Section « Le système que nous installons : Loxone » et bandeau « Vous rentrez » */

export const loxone = {
  head: {
    eyebrow: "Partenaire Loxone",
    title: "Le système que nous installons : Loxone.",
    lead: "Loxone est un fabricant autrichien d'automatisation du bâtiment. Un seul système relie l'éclairage, les ombrages, le chauffage, l'énergie et la sécurité. Partenaires Loxone, nous le concevons, l'installons et l'entretenons chez vous.",
  },
  stepsTitle: "Comment ça marche",
  steps: [
    {
      place: "Au plafond",
      title: "Des capteurs mesurent.",
      text: "Le détecteur de présence sait si la pièce est occupée et s'il y fait assez clair. D'autres capteurs suivent la température et l'humidité.",
    },
    {
      place: "Dans le tableau électrique",
      title: "Le boîtier central décide.",
      text: "Chez Loxone, il s'appelle le Miniserver. De la taille d'une main, il applique vos réglages, jour et nuit.",
    },
    {
      place: "Au mur et dans votre poche",
      title: "La maison agit, vous gardez la main.",
      text: "Lumière, ombrages et chauffage se règlent seuls. Le pavé au mur et l'application, chez vous comme en voyage, vous laissent tout changer.",
    },
  ],
  figure: {
    title: "Le boîtier central",
    text: "Un seul boîtier pilote toute la maison.",
    description:
      "Schéma : un boîtier central posé sur une plaque, relié à quatre modules : un spot, un store à lamelles, un thermostat et un panneau solaire.",
  },
  film: {
    /** Identifiant YouTube */
    id: "Y5Ol6X2HDeE",
    title: "Loxone, filmé chez des Romands",
    text: "Un film de Loxone tourné à Estavayer-le-Lac (FR)\u00a0: éclairage, ombrages, accès, sécurité, audio et énergie solaire travaillent ensemble, en arrière-plan.",
    caption: "Quand la maison pense avec vous à Estavayer-le-Lac",
    meta: "Loxone, sur YouTube. Août 2026.",
    play: "Lire le film",
    note: "La vidéo se charge depuis YouTube (mode sans cookies) au moment où vous la lancez.",
  },
  lists: [
    {
      id: "apports",
      title: "Ce que cela vous apporte",
      items: [
        {
          title: "Tout reste chez vous.",
          text: "Le système tourne dans votre bâtiment et vos réglages y sont enregistrés, pas chez un tiers. Si internet est coupé, tout continue de fonctionner chez vous.",
        },
        {
          title: "Vos équipements se raccordent.",
          text: "Pompe à chaleur, climatisation, installation solaire, porte de garage : dans la plupart des cas, nous les intégrons, après vérification sur place.",
        },
        {
          title: "Pas d'abonnement obligatoire.",
          text: "L'application, les mises à jour et l'accès à distance sont gratuits. Seuls quelques services en option sont payants.",
        },
      ],
    },
    {
      id: "a-savoir",
      title: "À savoir avant de choisir",
      items: [
        {
          title: "Une seule marque au cœur.",
          text: "Le boîtier central et ses modules viennent de Loxone. Tous les objets connectés du commerce ne s'y raccordent pas.",
        },
        {
          title: "Un boîtier central.",
          text: "Tout passe par lui : c'est l'élément à protéger et à sauvegarder.",
        },
        {
          title: "Un vrai projet.",
          text: "Il faut une étude, du câblage et des réglages. Le budget dépasse celui de quelques objets connectés.",
        },
      ],
    },
  ],
};

export const statement = {
  label: "Le retour à la maison",
  lines: ["Vous rentrez.", "Tout est déjà prêt."],
  lead: "Pendant votre trajet, la maison s'est préparée. Vous n'avez touché à rien.",
  timelineTitle: "Avant votre arrivée",
  /** Ce que la maison fait seule avant le retour : heure, domaine, action */
  timeline: [
    { time: "17:30", domain: "Climat", text: "Le chauffage remonte\u00a0: 21\u00a0°C au séjour à votre arrivée." },
    { time: "17:45", domain: "Énergie", text: "La voiture finit de charger avec le solaire de l'après-midi." },
    { time: "18:10", domain: "Ombrage", text: "Les stores remontent côté jardin, le soleil est passé." },
    { time: "18:14", domain: "Accès", text: "La porte du garage s'ouvre à votre approche, l'alarme se désactive." },
    { time: "18:15", domain: "Éclairage", text: "Lumière d'accueil dans l'entrée, votre musique reprend." },
  ],
  video: {
    alt: "Un lampadaire s'allume doucement dans un séjour à la tombée de la nuit",
    play: "Lire la vidéo",
    pause: "Mettre la vidéo en pause",
  },
};
