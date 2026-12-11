# Charte graphique AVF Domotique

Principe : **la nuit et la lumière**. Des fonds nuit encadrent la page (haut de page, bandeaux, pied de page), le contenu se lit sur un blanc légèrement froid, et l'ambre n'apparaît que là où quelque chose s'allume.

## Palette

### Couleurs principales

| Couleur     | Hex       | Rôle                                                                                                  | Jeton (code)              |
| ----------- | --------- | ----------------------------------------------------------------------------------------------------- | ------------------------- |
| Nuit        | `#0C1524` | Fonds sombres : haut de page, bandeaux vidéo, pied de page, favicon                                   | `night`, `neutral`        |
| Nuit 2      | `#1B2840` | Surfaces sur fond nuit (cartes, menu), survols                                                        | `night-2`, `secondary`    |
| Encre       | `#0E141C` | Titres, texte fort, boutons principaux sur clair                                                      | `base-content`, `primary` |
| Blanc froid | `#FAFBFC` | Fond principal                                                                                        | `base-100`                |
| Ambre       | `#F3B763` | **La lumière** : lampes et soleil de la démo, point actif, logo du favicon, bouton principal sur nuit | `glow`, `warning`         |
| Ambre foncé | `#B8771C` | Accent graphique : traits, puces, numéros d'étape                                                     | `accent`                  |

### Teintes de service

| Teinte           | Hex       | Usage                                    | Jeton        |
| ---------------- | --------- | ---------------------------------------- | ------------ |
| Gris clair       | `#F1F3F6` | Sections alternées, cartes               | `base-200`   |
| Gris moyen       | `#E3E7EC` | Surfaces secondaires, vitrage de la démo | `base-300`   |
| Trait            | `#D6DBE2` | Bordures fines, séparateurs              | `rule`       |
| Bordure de champ | `#7E8794` | Contour des champs de formulaire (3:1)   | `field`      |
| Texte courant    | `#434D5B` | Paragraphes, chapeaux                    | `ink-2`      |
| Texte secondaire | `#5F6978` | Surtitres, légendes, mentions            | `muted`      |
| Texte sur nuit   | `#F4F6F9` | Titres et texte sur fond nuit            | `on-night`   |
| Texte sur nuit 2 | `#C3CAD6` | Texte secondaire sur fond nuit           | `on-night-2` |
| Trait sur nuit   | `#334158` | Séparateurs sur fond nuit                | `rule-night` |
| Ambre lisible    | `#7A4E0C` | Petit texte ambre sur fond clair         | `amber-deep` |
| Encre ambre      | `#3B2604` | Texte sur aplat ambre, sélection         | `amber-ink`  |
| Erreur           | `#B3261E` | Erreurs de formulaire, alarme de la démo | `error`      |

## Règles d'usage

1. **Clair au centre, nuit aux bords** : le haut de page, les bandeaux vidéo et le pied de page sont nuit ; les sections de contenu alternent blanc froid et gris clair.
2. **L'ambre, c'est la lumière** : il apparaît quand quelque chose s'allume, pour la section active et pour le bouton principal sur fond nuit. Pas d'ambre décoratif en aplat.
3. **L'ambre foncé ne porte pas de petit texte** sur fond clair (3,6:1) : pour du texte, utiliser `amber-deep`.
4. **Boutons principaux** : encre sur fond clair, ambre (texte encre) sur fond nuit.
5. **Sur les photos et vidéos**, le voile de lisibilité est un dégradé de nuit, jamais du noir pur.
6. Pas d'autres couleurs, pas d'ombres portées marquées, pas de dégradés décoratifs.

## Contrastes (WCAG)

| Texte                      | Sur blanc froid | Sur gris clair | Verdict                         |
| -------------------------- | --------------- | -------------- | ------------------------------- |
| Encre `#0E141C`            | 17,9:1          | 16,6:1         | AAA                             |
| Texte courant `#434D5B`    | 8,3:1           | 7,7:1          | AAA                             |
| Texte secondaire `#5F6978` | 5,4:1           | 5,0:1          | AA                              |
| Ambre lisible `#7A4E0C`    | 6,9:1           | 6,5:1          | AA                              |
| Erreur `#B3261E`           | 6,3:1           | 5,9:1          | AA                              |
| Ambre foncé `#B8771C`      | 3,6:1           | 3,3:1          | Grands textes et graphismes     |
| Bordure de champ `#7E8794` | 3,5:1           | 3,3:1          | Contours (3:1), jamais du texte |

| Texte                      | Sur nuit | Sur nuit 2 | Verdict |
| -------------------------- | -------- | ---------- | ------- |
| Texte sur nuit `#F4F6F9`   | 16,9:1   | 13,6:1     | AAA     |
| Texte sur nuit 2 `#C3CAD6` | 11,1:1   | 8,9:1      | AAA     |
| Ambre `#F3B763`            | 10,2:1   | 8,3:1      | AAA     |
| Encre sur aplat ambre      | 10,4:1   |            | AAA     |

## Typographie

- **Geist** (variable), auto-hébergée (`@fontsource-variable/geist`). Une seule famille.
- Titres : graisse **300**, interlettrage serré (−0,03 em), interligne 1,05. C'est la signature de la charte.
- Échelle fluide (`clamp`) : `text-display` (titre du haut de page), `text-display-s`, `text-section` (titres de section), `text-title` (titres de carte), `text-lead` (chapeaux), `text-body` (17 px, interligne 1,55).
- Surtitres : 13 px, capitales, interlettrage +0,08 em, texte secondaire.

## Mise en page

- Conteneur `wrap` : 90 rem maximum, gouttières fluides (`--gutter` : 1 / 1,5 / 4 rem) et zones sûres des écrans à encoche.
- Espacements de section : `section-pad` (`--section` : 4,5 / 6 / 9 rem) et `band-pad` pour les sections sur gris (`--section-s`).
- Rayons : 0,5 rem pour les champs et boutons, 0,75 rem pour les cartes.

## Logo et favicon

- Logo : monogramme « AVF » (couleur héritée : encre sur clair, blanc sur nuit), suivi de « Domotique » derrière un filet vertical.
- Favicon : carré arrondi nuit, toit ambre.

## Où c'est défini

- Couleurs, typographie et rythme : `src/assets/main.css` (thème daisyUI `avf`, bloc `@theme`, variables `:root`). Toute modification passe par ce fichier **et** par cette charte.
- Logo : `src/components/ui/AppLogo.vue`. Favicon : `public/favicon.svg`. Image de partage : `public/og-image.jpg`.
