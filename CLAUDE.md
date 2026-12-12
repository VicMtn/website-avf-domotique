# CLAUDE.md

Site vitrine d'AVF Domotique Sàrl (Etoy, VD), **partenaire Loxone**. Stack, commandes et mise en ligne : voir `README.md`.

## Méthode de travail

- **Commits propres et validés** : à chaque point de commit, ne pas committer soi-même. Donner les commandes `git add …` / `git commit …` à exécuter, puis attendre la validation avant de continuer.
- Un commit = un sujet (une section, une page, la charte…). Messages au format conventionnel (`feat:`, `refactor:`, `docs:`…).
- Avant chaque commit : `npm run lint && npm run typecheck && npm test` doivent passer.
- Les textes vivent dans `src/content/`, pas en dur dans les composants.
- Vocabulaire : AVF est **partenaire Loxone**, jamais « installateur Loxone » (statut voulu par AVF). Le verbe « installer » reste correct pour décrire le travail.
- Typographie française : espace insécable (U+00A0) avant `: ; ? ! %` et `°C`, après `«` et avant `»`.

## Refonte V46 (implémentée, décembre 2026)

`AVF-DOMOTIQUE.CH.V46.html` (non versionné, ignoré par git) est un build d'une version plus avancée du site. Il sert de **référence** : on réimplémente proprement dans le repo, on ne copie pas le bundle.

### Décisions validées

**Charte** : on adopte celle de la V46 (fonds nuit `#0C1524` / `#1B2840`, encre `#0E141C`, ambre `#F3B763` pour la lumière, accent ambre foncé `#B8771C`, police **Geist**), implémentée de façon moderne (jetons Tailwind v4 `@theme` + thème daisyUI, police auto-hébergée, pas de base64). `CHARTE.md` est mis à jour en conséquence et reste la source de vérité.

**À garder (K)**

- K1 Textes orientés bénéfice, bouton « Réserver ma visite gratuite », phrase de réassurance, title/meta/og revus.
- K2 Section Loxone : « Comment ça marche » (capteurs → Miniserver → mur et appli), « Ce que cela vous apporte », « À savoir avant de choisir ». Remplace CommitmentsSection.
- K3 Film YouTube en façade (`youtube-nocookie`, chargé au clic uniquement), mentionné dans la confidentialité.
- K4 « D'où vous partez » (neuf / rénovation / déjà Loxone) + 4 étapes : remplace BuildSection et ProcessSection.
- K5 « Ce qui fait le prix » : 4 critères + 2 fourchettes indicatives (voir ci-dessous).
- K6 Formulaire : listes « Votre bâtiment » et « Votre projet », bloc de coordonnées.
- K7 Démo « pavé de verre » (Touch Pure Flex) : remplace la démo plan d'étage.
- K8 Exemples professionnels compacts (Boutique, Restaurant, Bureaux + « Et chez vous ? »), libellés « Projet type ».
- K9 Vidéo du héros (le bandeau « Vous arrivez. Tout est déjà prêt. » a été retiré ensuite) : fichiers optimisés, poster, `muted`, `preload="none"`, image fixe si `prefers-reduced-motion`.
- K10 Barre d'action fixe sur mobile, footer avec plan du site et crédits, fallback sans JS.

**À laisser de côté (D)**

- D1 Médias en base64 · D2 musique d'ambiance · D3 animation d'ouverture · D4 chatbot · D5 moteur 3D « Hairline » (`Function()`, CSP) : pas de schéma, la section Loxone parle du Miniserver en texte · D6 navigation à 7 entrées (rester à 4-5).
- D7 La section **Équipe** a d'abord été conservée, puis **retirée** (décembre 2026), peut-être réintroduite plus tard : la récupérer dans l'historique git (`TeamSection.vue`, `content/team.ts`, `AppIcon.vue`, `content/icons.ts`).
- D8 Le domaine **Sécurité est conservé** à côté d'éclairage, ombrage, climat et énergie.

### Prix au m² (TTC, matériel + étude + pose + programmation)

Affichés au m² de surface habitable, comme le fait Loxone, avec un exemple chiffré calculé automatiquement.

| Projet                      | Prix au m²            | Exemple affiché              | Hypothèse                                                      |
| --------------------------- | --------------------- | ---------------------------- | -------------------------------------------------------------- |
| Rénovation simple           | **CHF 80 – 150 /m²**  | 120 m² : CHF 9’600 – 18’000  | Loxone Air, éclairage + ombrages, appartement ou villa habitée |
| Installation neuve complète | **CHF 250 – 350 /m²** | 200 m² : CHF 50’000 – 70’000 | Loxone Tree, les cinq domaines                                 |

Base : règle Loxone de ~200-250 CHF/m² pour un équipement complet (matériel seul, hors étude, pose et programmation) et packs matériel Loxone CH de 4'700 à 15'800 CHF TTC. **Chiffres indicatifs à faire valider par AVF.** Contenu dans `src/content/budget.ts`. Page Loxone « Combien coûte une maison intelligente ? » (https://www.loxone.com/frfr/smart-home/combien-coute-une-maison-intelligente/) : source d'inspiration demandée, non lue (accès automatisé refusé). Coller son texte pour reprendre ses sous-titres et reformulations.

### Pages légales

- **Mentions légales** : éditeur, UID, hébergeur, propriété intellectuelle, **crédits et droits des images** (photos et vidéos provisoires Pexels / Unsplash, visuels dérivés Creative Tim MIT, film Loxone YouTube). Loxone est une marque de Loxone Electronics GmbH.
- **Confidentialité** (nLPD suisse, + RGPD pour les visiteurs UE) : concise mais complète : responsable, données collectées (formulaire, logs serveur), finalités, Web3Forms (transfert hors de Suisse), hébergeur Infomaniak, YouTube au clic, stockage local (brouillon du formulaire, sessionStorage), pas de cookies ni de suivi, durées de conservation, droits, contact.

### À compléter plus tard

- **Téléphone** : pas de ligne pour l'instant. Ne rien afficher (pas de placeholder visible) ; prévoir le champ dans `src/content/site.ts` pour l'ajouter ensuite.
- Photos et vidéos **provisoires** : à remplacer par nos réalisations.
- Valeurs entre crochets dans `src/content/site.ts` (rue, UID, gérants, prestataire de messagerie).
- Crédits (`src/content/credits.ts`) : nom des photographes Pexels et origine exacte de la vidéo d'ambiance du haut de page, à confirmer.
- Pages légales : à faire relire avant la mise en ligne.
