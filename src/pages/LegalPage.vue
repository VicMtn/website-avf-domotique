<script setup lang="ts">
import { usePageMeta } from "@/composables/usePageMeta";
import PageIntro from "@/components/ui/PageIntro.vue";
import { credits, licenses } from "@/content/credits";
import { site } from "@/content/site";

usePageMeta({
  title: "Mentions légales",
  description: `Mentions légales du site ${site.url.replace("https://", "")} : éditeur, hébergement, marques et crédits.`,
  noindex: true,
});
</script>

<template>
  <div class="wrap section-pad">
    <PageIntro eyebrow="Informations" title="Mentions légales" updated="décembre 2026" />

    <div class="prose-avf mt-6">
      <h2>Éditeur du site</h2>
      <p>
        <strong>{{ site.legalName }}</strong
        ><br />
        {{ site.address.street }}, {{ site.address.zip }} {{ site.address.city }} ({{ site.address.canton }}), Suisse<br />
        Numéro IDE : {{ site.legal.uid }}<br />
        Inscrite au {{ site.legal.register }}<br />
        Associés gérants : {{ site.legal.managers }}
      </p>
      <p>
        E-mail : <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <template v-if="site.phone"><br />Téléphone : {{ site.phone }}</template>
      </p>

      <h2>Hébergement</h2>
      <p>{{ site.legal.host }}</p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, illustrations et la mise en page de ce site appartiennent à {{ site.legalName }}, sauf mention
        contraire. Toute reproduction nécessite une autorisation écrite préalable. Les photos, vidéos et ressources de
        tiers listées ci-dessous restent la propriété de leurs auteurs et sont utilisées selon leur licence.
      </p>

      <h2>Crédits photos, vidéos et ressources</h2>
      <p>
        Les photos et vidéos de ce site sont <strong>provisoires</strong> : elles illustrent nos services en attendant
        des images de nos propres réalisations. Les « projets types » ne sont pas des réalisations d'{{ site.name }}.
      </p>
      <ul>
        <li v-for="c in credits" :key="c.usage">
          <strong>{{ c.usage }}</strong> :
          <template v-if="c.author">{{ c.author }}, </template>
          <a v-if="c.href" :href="c.href" rel="noopener" target="_blank">{{ c.source }}</a>
          <template v-else>{{ c.source }}</template>
          ({{ c.license }}).
        </li>
      </ul>
      <p>
        Conditions des licences :
        <template v-for="(l, i) in licenses" :key="l.href">
          <a :href="l.href" rel="noopener" target="_blank">{{ l.name }}</a
          >{{ i < licenses.length - 1 ? ", " : "." }}
        </template>
        Ces licences autorisent un usage commercial gratuit ; elles n'impliquent aucun soutien des auteurs, ni des
        personnes, lieux ou marques représentés.
      </p>

      <h2>Marques</h2>
      <p>
        Loxone, Miniserver, Loxone Tree, Loxone Air et Touch Pure Flex sont des marques de Loxone Electronics GmbH.
        {{ site.name }} est une entreprise indépendante, partenaire Loxone : elle conçoit, installe et entretient des
        systèmes Loxone. Ce site est édité par {{ site.legalName }}, pas par Loxone.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Les informations publiées sur ce site, en particulier les fourchettes de prix et la démonstration, sont fournies
        à titre indicatif et ne constituent pas une offre. Les fonctions, le matériel et le prix d'une installation sont
        précisés dans une offre écrite, établie après visite. {{ site.legalName }} décline toute responsabilité quant au
        contenu des sites externes vers lesquels ce site renvoie.
      </p>

      <h2>Protection des données</h2>
      <p>
        Le traitement de vos données personnelles est décrit dans notre
        <RouterLink to="/confidentialite">politique de confidentialité</RouterLink>.
      </p>
    </div>
  </div>
</template>
