<script setup lang="ts">
import { usePageMeta } from "@/composables/usePageMeta";
import PageIntro from "@/components/ui/PageIntro.vue";
import { site } from "@/content/site";

usePageMeta({
  title: "Politique de confidentialité",
  description: `Comment ${site.legalName} traite vos données personnelles, conformément à la nLPD et au RGPD.`,
});

const summary = [
  "Aucun cookie, aucune mesure d'audience, aucun suivi publicitaire.",
  "Polices, photos et vidéos sont hébergées avec le site, en Suisse.",
  "Le film YouTube ne se charge que si vous le lancez.",
  "Vos coordonnées servent uniquement à répondre à votre demande. Elles ne sont jamais vendues.",
];
</script>

<template>
  <div class="wrap section-pad">
    <PageIntro eyebrow="Protection des données" title="Politique de confidentialité" updated="décembre 2026" />

    <!-- À faire relire avant la mise en ligne -->
    <div class="prose-avf mt-6">
      <p>
        Cette politique explique quelles données personnelles nous traitons lorsque vous visitez ce site ou nous
        contactez. Elle suit la loi fédérale sur la protection des données (nLPD) et, pour les visiteurs de l'Union
        européenne, le règlement général sur la protection des données (RGPD).
      </p>

      <h2>En bref</h2>
      <ul>
        <li v-for="s in summary" :key="s">{{ s }}</li>
      </ul>

      <h2>Responsable du traitement</h2>
      <p>
        {{ site.legalName }}, {{ site.address.street }}, {{ site.address.zip }} {{ site.address.city }}, Suisse.<br />
        Contact pour toute question sur vos données : <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      </p>

      <h2>Lors de votre visite</h2>
      <p>
        Ce site ne dépose <strong>aucun cookie</strong>, n'enregistre rien dans votre navigateur et n'utilise aucun
        outil de mesure d'audience ni de suivi publicitaire. Les polices de caractères, photos et vidéos sont servies
        par notre hébergeur : leur affichage n'envoie aucune requête à un service tiers.
      </p>
      <p>
        Comme tout serveur web, notre hébergeur enregistre des journaux techniques : adresse IP, date et heure, page
        demandée, navigateur et système. Ils servent uniquement à la sécurité et au bon fonctionnement du site, ne sont
        pas utilisés pour vous identifier et sont effacés après une durée limitée.
      </p>

      <h2>Le film YouTube</h2>
      <p>
        La section Loxone présente un film hébergé sur YouTube. Tant que vous ne le lancez pas, seul un aperçu hébergé
        sur notre site s'affiche et <strong>aucune donnée n'est envoyée à YouTube</strong>. Si vous cliquez sur « Lire
        le film », le lecteur est chargé depuis youtube-nocookie.com : Google (Google Ireland Limited et Google LLC,
        États-Unis) reçoit alors votre adresse IP et des informations techniques sur votre appareil, et peut enregistrer
        des données dans votre navigateur pendant la lecture. Ce traitement relève de Google :
        <a href="https://policies.google.com/privacy" rel="noopener" target="_blank"
          >règles de confidentialité de Google</a
        >. En lançant le film, vous y consentez ; ne le lancez pas si vous ne le souhaitez pas.
      </p>

      <h2>Lorsque vous nous contactez</h2>
      <p>Par le formulaire ou par e-mail, nous recevons les données que vous nous transmettez :</p>
      <ul>
        <li>nom et prénom, entreprise le cas échéant ;</li>
        <li>adresse e-mail et, si vous l'indiquez, numéro de téléphone ;</li>
        <li>type de bâtiment, type de projet et description de votre projet.</li>
      </ul>
      <p>
        Ces données servent uniquement à répondre à votre demande, à organiser une visite, à établir une offre et, si
        vous devenez client, à réaliser et suivre l'installation. Nous ne les utilisons ni pour de la publicité, ni pour
        du profilage, et ne prenons aucune décision automatisée à votre sujet. Pour les visiteurs de l'Union européenne,
        ce traitement repose sur les mesures précontractuelles demandées (art. 6, al. 1, let. b RGPD).
      </p>

      <h2>Prestataires</h2>
      <p>
        Vos données ne sont ni vendues, ni louées. Elles sont traitées par les prestataires suivants, uniquement pour
        les besoins décrits ici :
      </p>
      <ul>
        <li>hébergement du site : {{ site.legal.host }} ;</li>
        <li>transmission du formulaire de contact : {{ site.legal.formService }} ;</li>
        <li>messagerie électronique : {{ site.legal.mailHost }} ;</li>
        <li>lecture du film, seulement si vous le lancez : Google (YouTube).</li>
      </ul>

      <h3>Transferts hors de Suisse</h3>
      <p>
        Le formulaire transite par Web3Forms, dont les serveurs se trouvent aux États-Unis et l'éditeur en Inde. Ce
        service ne conserve pas les demandes : il les transmet à notre adresse e-mail et efface ses journaux techniques
        environ tous les deux mois. Ces pays n'offrent pas tous un niveau de protection reconnu comme adéquat par le
        Conseil fédéral ; le transfert a lieu parce qu'il est nécessaire pour traiter la demande que vous nous adressez
        (art. 17, al. 1, let. b nLPD). Si vous préférez que vos données restent en Suisse, écrivez-nous directement à
        <a :href="`mailto:${site.email}`">{{ site.email }}</a
        >.
      </p>
      <p>
        Les données transmises à Google lors de la lecture du film peuvent être traitées aux États-Unis ; Google LLC est
        certifiée selon le Swiss-U.S. Data Privacy Framework.
      </p>

      <h2>Durée de conservation</h2>
      <ul>
        <li>Journaux techniques du serveur : durée limitée fixée par l'hébergeur.</li>
        <li>Demandes restées sans suite : supprimées au plus tard deux ans après notre dernier échange.</li>
        <li>
          Données liées à un mandat : durée légale applicable aux documents commerciaux et comptables, soit dix ans
          (art. 958f CO).
        </li>
      </ul>

      <h2>Sécurité</h2>
      <p>
        Le site est servi uniquement en HTTPS : les données du formulaire sont chiffrées pendant leur transmission.
        L'accès à vos demandes est réservé aux personnes de notre équipe qui en ont besoin.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez à tout moment demander à savoir quelles données nous détenons sur vous, les faire rectifier ou
        supprimer, vous opposer à leur traitement ou en obtenir une copie dans un format courant. Écrivez-nous à
        <a :href="`mailto:${site.email}`">{{ site.email }}</a> : nous répondons dans un délai de trente jours.
      </p>
      <p>
        Vous pouvez aussi vous adresser au
        <a href="https://www.edoeb.admin.ch" rel="noopener" target="_blank"
          >Préposé fédéral à la protection des données et à la transparence (PFPDT)</a
        >
        ou, si vous résidez dans l'Union européenne, à l'autorité de protection des données de votre pays.
      </p>

      <h2>Modifications</h2>
      <p>
        Nous adaptons cette politique lorsque le site ou nos prestataires changent. La date de dernière mise à jour
        figure en haut de cette page.
      </p>
    </div>
  </div>
</template>
