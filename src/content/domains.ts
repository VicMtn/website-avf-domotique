import type { Picture } from "vite-imagetools";
import livingEvening from "@/assets/img/living-evening.jpg?w=480;800;1200&picture";
import blindsSun from "@/assets/img/blinds-sun.jpg?w=480;800;1200&picture";
import bayWindow from "@/assets/img/bay-window.jpg?w=480;800;1200&picture";
import solarRoof from "@/assets/img/solar-roof.jpg?w=480;800;1200&picture";
import homeDusk from "@/assets/img/home-dusk.jpg?w=480;800;1200&picture";

/** « Ne penser à plus rien » : les domaines pilotés. Photos provisoires, voir CREDITS.md. */
export interface Domain {
  title: string;
  text: string;
  image: Picture;
  alt: string;
}

export const domainsHead = {
  eyebrow: "Fonctions",
  title: "Ne penser à plus rien.",
  lead: "Lumière, ombrages, climat, énergie et sécurité se règlent d'eux-mêmes, à la maison comme au travail. Vous choisissez les domaines utiles, et vous ajoutez les autres plus tard, sans rien remplacer.",
};

export const domains: Domain[] = [
  {
    title: "Éclairage",
    text: "La lumière s'allume quand vous entrez et s'éteint derrière vous. Elle tient compte de la lumière du jour et garde chaque pièce à la bonne intensité. Une ambiance par moment\u00a0: plein éclairage pour travailler, lumière douce le soir, éclairage d'orientation discret la nuit.",
    image: livingEvening,
    alt: "Séjour le soir, canapé et lumière chaude",
  },
  {
    title: "Ombrage",
    text: "Les ombrages suivent le soleil, façade par façade\u00a0: ils gardent la fraîcheur en été et laissent entrer la chaleur gratuite en hiver. Par vent fort, ils remontent d'eux-mêmes pour se protéger. Et vous pouvez toujours les reprendre à la main.",
    image: blindsSun,
    alt: "Stores à lamelles traversés par la lumière du soleil",
  },
  {
    title: "Climat",
    text: "Chaque pièce garde la température choisie. Le chauffage baisse quand une fenêtre s'ouvre ou quand vous partez, et remonte avant votre retour. Pompe à chaleur, chauffage au sol ou climatisation\u00a0: tout travaille ensemble, sans se contrarier.",
    image: bayWindow,
    alt: "Séjour lumineux aux grandes baies vitrées",
  },
  {
    title: "Énergie",
    text: "Votre courant solaire sert d'abord sur place\u00a0: chauffage, eau chaude, recharge de la voiture. Le Gestionnaire d'énergie Loxone répartit selon vos priorités et lisse les pics de consommation. Vous voyez en direct ce que vous produisez et ce que vous consommez.",
    image: solarRoof,
    alt: "Maison aux panneaux solaires sur le toit, entourée de verdure",
  },
  {
    title: "Sécurité",
    text: "Alarme, détection de fumée et de fuite d'eau, présence simulée quand vous partez. En cas d'alerte, la lumière s'allume, les ombrages se lèvent et vous êtes prévenu sur votre téléphone, où que vous soyez. L'accès se gère par code ou badge, avec un historique des entrées.",
    image: homeDusk,
    alt: "Séjour éclairé à la tombée de la nuit, devant de grandes baies vitrées",
  },
];
