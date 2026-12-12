import { currency, perArea, ranges } from "./budget";

export interface Faq {
  q: string;
  a: string;
}

export const faqHead = {
  eyebrow: "Questions",
  title: "Vos questions, nos réponses.",
  lead: "Ce qu'on nous demande le plus souvent. Si votre question n'y est pas, écrivez-nous : nous vous répondons.",
  ask: { label: "Poser ma question", to: "/#contact" },
};

const [renovation, newBuild] = ranges;

/** Aussi publiées en données structurées (FAQPage) sur l'accueil */
export const faq: Faq[] = [
  {
    q: "Combien coûte une installation ?",
    a: `Comme chez Loxone, le prix se calcule au m² et dépend des fonctions choisies. À titre indicatif, comptez ${currency} ${renovation!.from} à ${renovation!.to} ${perArea} pour une rénovation simple et ${currency} ${newBuild!.from} à ${newBuild!.to} ${perArea} pour une installation neuve complète. Après la visite, vous recevez une offre détaillée, gratuite et sans engagement.`,
  },
  {
    q: "Combien puis-je économiser ?",
    a: "La domotique évite surtout les consommations inutiles. Le gain dépend de votre bâtiment et de vos habitudes : nous l'estimons avec vous lors de la visite.",
  },
  {
    q: "Est-ce possible en rénovation ?",
    a: "Oui. La version sans fil, Loxone Air, s'installe sans recâbler tout le bâtiment, y compris dans un logement habité ou un local en activité. Elle se combine avec le câblage Loxone Tree si vous faites aussi des travaux.",
  },
  {
    q: "Faut-il tout installer d'un coup ?",
    a: "Non. Vous commencez par ce qui compte le plus pour vous, par exemple l'éclairage et les ombrages du séjour. L'installation est prévue pour accueillir d'autres fonctions plus tard, sans repartir de zéro.",
  },
  {
    q: "Comment se passe la première visite ?",
    a: "Nous venons sur place, discutons de vos besoins et regardons votre installation. C'est gratuit et sans engagement. Vous recevez ensuite un concept adapté à votre bâtiment et une offre détaillée.",
  },
  {
    q: "Les travaux gênent-ils mon activité ?",
    a: "Dans un commerce, un restaurant, un hôtel, des bureaux ou un atelier, nous organisons les travaux selon vos contraintes et, quand c'est possible, en dehors de vos heures d'activité.",
  },
  {
    q: "Que se passe-t-il si internet est coupé ?",
    a: "Chez vous, rien ne change : éclairage, ombrages, chauffage et automatismes continuent de fonctionner. Seul l'accès à distance, depuis l'extérieur, attend le retour de la connexion.",
  },
  {
    q: "Mes données restent-elles chez moi ?",
    a: "Oui. Les réglages et l'historique sont enregistrés dans le Miniserver installé chez vous, pas sur un serveur extérieur. L'accès à distance est chiffré et vous décidez qui y a droit.",
  },
  {
    q: "Proposez-vous un contrat de maintenance ?",
    a: "Oui. Selon le contrat, il comprend les mises à jour, la surveillance à distance, des interventions prioritaires et l'évolution de vos réglages.",
  },
];
