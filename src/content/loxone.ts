/** Section « Le système que nous installons : Loxone » et bandeau « Vous arrivez » */

export const loxone = {
  head: {
    eyebrow: "Partenaire Loxone",
    title: "Le système que nous installons\u00a0: Loxone.",
    lead: "Loxone est un fabricant autrichien d'automatisation du bâtiment. Un seul système, piloté par un Miniserver, relie tout ce qui fait le confort et l'énergie d'un bâtiment. Partenaires Loxone, nous le concevons, l'installons et l'entretenons chez vous.",
  },
  stepsTitle: "Comment ça marche",
  steps: [
    {
      place: "Au plafond et aux murs",
      title: "Des capteurs mesurent.",
      text: "Présence, luminosité, température, humidité, vent\u00a0: le bâtiment sait ce qui se passe, pièce par pièce.",
    },
    {
      place: "Dans le tableau électrique",
      title: "Le Miniserver décide.",
      text: "Le cerveau de l'installation, de la taille d'une main. Il applique vos réglages jour et nuit, même sans internet.",
    },
    {
      place: "Partout dans le bâtiment",
      title: "Tout agit, vous gardez la main.",
      text: "Lumière, ombrages, chauffage et le reste se règlent seuls. Un interrupteur ou l'application suffisent pour changer d'avis.",
    },
  ],
  /** Les cinq piliers, puis tout ce que le Miniserver sait piloter en plus */
  scope: {
    title: "Cinq piliers. Et bien plus encore.",
    lead: "Éclairage, ombrages, climat, énergie et sécurité sont la base. Mais le Miniserver pilote presque tout ce qui se branche dans un bâtiment, et le fait travailler ensemble.",
    pillarsLabel: "La base",
    pillars: ["Éclairage", "Ombrages", "Climat", "Énergie", "Accès et sécurité"],
    moreLabel: "Et aussi",
    more: [
      { id: "audio", label: "Audio multiroom" },
      { id: "arrosage", label: "Arrosage du jardin" },
      { id: "piscine", label: "Piscine" },
      { id: "sauna", label: "Sauna" },
      { id: "ventilation", label: "Ventilation et qualité de l'air" },
      { id: "recharge", label: "Recharge de la voiture" },
      { id: "portail", label: "Portail et porte de garage" },
      { id: "portier", label: "Portier vidéo" },
      { id: "exterieur", label: "Éclairage extérieur" },
      { id: "pergola", label: "Pergola et stores de terrasse" },
      { id: "electromenager", label: "Électroménager" },
      { id: "comptage", label: "Comptage d'énergie" },
    ],
    outro:
      "Une idée qui n'est pas dans la liste\u00a0? Parlez-nous-en\u00a0: dans la plupart des cas, elle se raccorde.",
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
          text: "Le Miniserver et ses modules viennent de Loxone. Tous les objets connectés du commerce ne s'y raccordent pas.",
        },
        {
          title: "Un Miniserver au cœur.",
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
  label: "L'arrivée",
  lines: ["Vous arrivez.", "Tout est déjà prêt."],
  lead: "Avant votre arrivée, le bâtiment s'est préparé. Vous n'avez touché à rien.",
  timelineTitle: "Avant votre arrivée",
  /** Ce que le bâtiment fait seul avant l'arrivée : heure, domaine, action */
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
