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
    id: "cLo-cGVJqdM",
    title: "Loxone, filmé dans une vraie maison",
    text: "Un film de Loxone : une maison existante, équipée pièce après pièce. Éclairage, ombrages, musique.",
    caption: "Rénovation domotique : une maison devenue entièrement automatisée",
    meta: "LOXONE FR, sur YouTube. Janvier 2026.",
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
  video: {
    alt: "Un lampadaire s'allume doucement dans un séjour à la tombée de la nuit",
    play: "Lire la vidéo",
    pause: "Mettre la vidéo en pause",
  },
};
