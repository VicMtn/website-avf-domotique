# avf-domotique.ch

Site vitrine d'AVF Domotique Sàrl (Etoy, VD) : installation de domotique Loxone.

**Stack** : Vue 3 + TypeScript, Vite, Tailwind CSS v4, daisyUI 5, pré-rendu statique avec `vite-ssg`.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vérifie les types puis génère le site statique dans dist/
npm run preview    # sert dist/
npm test           # tests unitaires (Vitest)
npm run lint       # ESLint (Vue + TypeScript)
npm run format     # Prettier, tri des classes Tailwind compris
```

## Charte graphique

Palette, règles d'usage et contrastes : voir [`CHARTE.md`](CHARTE.md).

## Structure

- `src/content/` : **tous les textes et données**, une fiche par section (`hero.ts`, `demo.ts`, `domains.ts`, `budget.ts`, `faq.ts`…), plus `site.ts` (coordonnées, navigation, pied de page) et `credits.ts` (crédits des visuels). **Les valeurs entre crochets sont à compléter.**
- `src/pages/` : une page par route (`routes.ts`) ; l'accueil assemble les sections.
- `src/components/sections/` : une section de l'accueil par fichier, dans l'ordre de la page.
- `src/components/demo/` : démo « pavé de verre » (pavé et pièce dessinée), logique dans `src/composables/useRoomDemo.ts`.
- `src/components/loxone/` : schéma du boîtier central, film YouTube chargé au clic.
- `src/components/layout/` : en-tête, pied de page, barre de réservation mobile.
- `src/components/ui/` : petits composants réutilisables (image responsive, vidéo d'ambiance, en-tête de section…).
- `src/composables/` : logique partagée (métadonnées, défilement, section active, démo).
- `src/assets/` : `main.css` (thème daisyUI `avf`, jetons de la charte), `img/` et `video/` (visuels **provisoires**, voir `img/CREDITS.md`).
- `public/` : fichiers copiés tels quels (`favicon.svg`, `og-image.jpg`, `.htaccess`, `robots.txt`).

Décisions de la refonte, points à compléter (téléphone, crédits, prix) : voir [`CLAUDE.md`](CLAUDE.md).

### Images et vidéos

- Photos : importer avec `?w=…&picture` et afficher avec `<AppPicture>` (AVIF, WebP et JPEG générés au build).
- Vidéos d'ambiance : MP4 H.264 sans son, 720p, `-movflags +faststart`, avec une image fixe extraite de la vidéo ; afficher avec `<AmbientVideo>`.
- Chaque visuel ajouté ou remplacé se crédite dans `src/content/credits.ts` (affiché dans les mentions légales).

## Mise en ligne (Infomaniak)

### Première mise en ligne

1. **Manager Infomaniak > Hébergement** : créer le site `avf-domotique.ch` et noter son **dossier racine** (souvent `/sites/avf-domotique.ch`).
2. **Certificat SSL** : dans les réglages du site, activer le certificat Let's Encrypt pour `avf-domotique.ch` et `www.avf-domotique.ch`, puis l'option qui **force le HTTPS**.
3. **www** : rediriger `www.avf-domotique.ch` vers `avf-domotique.ch` (redirection 301 dans les réglages du site).
4. **Accès** : dans **FTP / SSH**, créer un compte et noter l'hôte, l'utilisateur et le mot de passe.

### À chaque mise à jour

1. Vérifier que `.env.local` contient la clé Web3Forms (elle est intégrée au build).
2. Construire et vérifier :
   ```bash
   npm ci && npm run lint && npm test && npm run build
   npm run preview   # contrôle local de dist/
   ```
3. Envoyer **le contenu** de `dist/` (pas le dossier lui-même) dans le dossier racine du site, via le **WebFTP** du Manager Infomaniak :
   - activer l'affichage des fichiers cachés, pour voir et remplacer `.htaccess` ;
   - supprimer l'ancien contenu du dossier racine (les fichiers de `assets/` changent de nom à chaque build) ;
   - déposer le contenu de `dist/` en conservant l'arborescence : `index.html`, `.htaccess`, `404/`, `assets/` (images et vidéos comprises), `confidentialite/`, `mentions-legales/`, `favicon.svg`, `og-image.jpg`, `robots.txt`, `sitemap.xml`.
   - Plus rapide si le WebFTP sait extraire une archive : créer le zip **depuis l'intérieur** de `dist/` (`cd dist && zip -r ../site.zip . && cd ..`), le déposer à la racine, l'extraire, puis supprimer `site.zip`.

### Vérifications après mise en ligne

- `https://avf-domotique.ch/`, `/confidentialite/`, `/mentions-legales/` s'affichent ; `http://` et `www` redirigent vers `https://avf-domotique.ch/`.
- Une adresse inexistante (`/test`) affiche la page 404 du site.
- Le formulaire envoie bien un e-mail à `info@avf-domotique.ch` depuis le site en ligne.
- `https://avf-domotique.ch/sitemap.xml` et `/robots.txt` répondent.
- En-têtes : `curl -I https://avf-domotique.ch/` montre `x-content-type-options: nosniff`.
- Aperçu de partage : coller l'URL dans un message (WhatsApp, LinkedIn…) affiche l'image et le titre.

### Ensuite

- **Google Search Console** : ajouter le domaine, puis soumettre `https://avf-domotique.ch/sitemap.xml`.
- **Google Business Profile** : fiche « AVF Domotique » à Etoy, avec le lien vers le site.

## Formulaire de contact

Envoi via [Web3Forms](https://docs.web3forms.com), isolé dans `src/services/contact.ts` (requête JSON).

1. Créer une clé sur https://web3forms.com avec l'adresse `info@avf-domotique.ch`.
2. Copier `.env.example` en `.env.local` et renseigner `VITE_CONTACT_ACCESS_KEY` (la clé est publique par conception).
3. Rebuilder : la clé est intégrée au JavaScript au moment du build.

Sans clé : envoi simulé en développement ; en production, le formulaire affiche une erreur et propose l'e-mail direct.
