import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/content/LegalPageLayout';
import { buildMetadata } from '@/lib/seo/metadata';
import { requirePage } from '@/lib/pages';
import { NAP, SITE } from '@/lib/constants';

const PAGE = requirePage('politique-confidentialite');

export const metadata: Metadata = buildMetadata({
  title: PAGE.seoTitle,
  description: PAGE.seoDescription,
  path: PAGE.path,
});

export default function Page() {
  return (
    <LegalPageLayout
      slug={PAGE.slug}
      title="Politique de confidentialité"
      updatedAt="2026-12-17"
    >
      <p>
        Cette politique de confidentialité décrit comment {SITE.legalName}{' '}
        collecte, utilise et protège vos données personnelles lorsque vous
        utilisez le site{' '}
        <a href={SITE.url}>{SITE.url.replace('https://', '')}</a> ou que vous
        remplissez l'un de nos formulaires sur Facebook ou Instagram,
        conformément au Règlement général sur la protection des données (RGPD) et à la loi
        Informatique et Libertés.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <strong>{SITE.legalName}</strong>, {NAP.streetAddress},{' '}
        {NAP.postalCode} {NAP.addressLocality}. L'identité complète de
        l'entreprise figure dans nos{' '}
        <a href="/mentions-legales">mentions légales</a>. Pour toute demande
        relative à vos données, utilisez notre{' '}
        <a href="/contact">formulaire de contact</a> ou appelez-nous au{' '}
        <a href={NAP.phoneHref}>{NAP.phoneDisplay}</a>.
      </p>

      <h2>Données collectées</h2>
      <p>
        Nous collectons uniquement les données nécessaires au traitement de
        votre demande. Elles dépendent du formulaire que vous utilisez.
      </p>
      <h3>Formulaire de devis et simulateur du site</h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Identité et coordonnées</strong> : nom ou prénom, téléphone,
          email, adresse ou commune du chantier.
        </li>
        <li>
          <strong>Votre projet</strong> : type de prestation, description du
          besoin, réponses données au simulateur.
        </li>
        <li>
          <strong>Origine de la demande</strong> : page depuis laquelle le
          formulaire est envoyé, site qui vous a amené chez nous, date et heure
          d'envoi.
        </li>
        <li>
          <strong>Données techniques</strong> : adresse IP, utilisée notamment
          pour bloquer les envois automatisés.
        </li>
      </ul>
      <h3>Formulaires Facebook et Instagram</h3>
      <p>
        Lorsque vous demandez un devis depuis l'une de nos publicités, nous
        recevons les réponses que vous validez : nom, téléphone, email si vous
        l'indiquez, commune du chantier, statut de propriétaire ou de
        locataire, travaux envisagés et délai souhaité.
        Facebook ou Instagram peut préremplir certains champs à partir de votre
        profil ; vous pouvez les modifier avant l'envoi.
      </p>
      <p>
        Les champs signalés comme obligatoires sont nécessaires pour vous
        recontacter et étudier votre projet. Sans eux, la demande ne peut pas
        être envoyée.
      </p>

      <h2>Finalités du traitement</h2>
      <p>Vos données sont utilisées exclusivement pour :</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Étudier votre demande de devis ;</li>
        <li>Vous recontacter dans le cadre de cette demande ;</li>
        <li>Établir un devis et assurer le suivi commercial ;</li>
        <li>Exécuter, le cas échéant, le contrat conclu avec vous ;</li>
        <li>
          Savoir par quel canal les demandes nous parviennent (site, moteur de
          recherche, publicité).
        </li>
      </ul>

      <h2>Bases légales</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Étude de votre demande et devis</strong> : mesures
          précontractuelles prises à votre demande, puis exécution du contrat
          (article 6.1.b du RGPD).
        </li>
        <li>
          <strong>Rappel téléphonique</strong> : votre consentement, donné dans
          le formulaire (article 6.1.a). Vous pouvez le retirer à tout moment.
        </li>
        <li>
          <strong>Facturation et comptabilité</strong> : obligation légale
          (article 6.1.c).
        </li>
        <li>
          <strong>Suivi de l'origine des demandes et protection contre les
          envois automatisés</strong> : notre intérêt légitime à mesurer
          l'efficacité de notre communication et à sécuriser nos formulaires
          (article 6.1.f).
        </li>
      </ul>

      <h2>Durée de conservation</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Demande sans suite</strong> : 3 ans au maximum à compter de
          votre dernier contact avec nous.
        </li>
        <li>
          <strong>Contrat signé</strong> : 10 ans pour les pièces comptables.
        </li>
        <li>
          <strong>Chez Web3Forms</strong>, qui achemine les formulaires du
          site : 3 ans au maximum selon ses conditions.
        </li>
        <li>
          <strong>Chez Meta</strong> : les réponses aux formulaires Facebook et
          Instagram restent à notre disposition pendant 90 jours. Meta peut
          conserver d'autres données selon sa propre politique.
        </li>
      </ul>

      <h2>Destinataires</h2>
      <p>
        Vos données ne sont jamais vendues, ni cédées à d'autres entreprises
        pour leur propre prospection. Au sein de {SITE.legalName}, seules les
        personnes chargées de votre demande y ont accès. Nous faisons appel aux
        services suivants :
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <strong>Web3Forms</strong> (société Web3Creative, Inde) : réception
          et transmission par email des formulaires du site. Voir son{' '}
          <a
            href="https://web3forms.com/dpa"
            rel="noopener noreferrer"
            target="_blank"
          >
            accord de traitement des données
          </a>
          .
        </li>
        <li>
          <strong>Meta</strong> (Facebook et Instagram) : diffusion de nos
          publicités et collecte des réponses à leurs formulaires. Meta utilise
          aussi des données pour son propre compte, selon sa{' '}
          <a
            href="https://www.facebook.com/privacy/policy/"
            rel="noopener noreferrer"
            target="_blank"
          >
            politique de confidentialité
          </a>
          .
        </li>
        <li>
          <strong>Vercel</strong> (États-Unis) : hébergement du site.
        </li>
        <li>
          <strong>Google</strong> : affichage des cartes Google Maps intégrées
          au site, uniquement si vous cliquez sur « Afficher la carte ». Leur
          chargement transmet alors à Google votre adresse IP et des
          informations sur votre navigateur, selon ses{' '}
          <a
            href="https://policies.google.com/privacy?hl=fr"
            rel="noopener noreferrer"
            target="_blank"
          >
            règles de confidentialité
          </a>
          .
        </li>
      </ul>

      <h2>Transferts hors de l'Union européenne</h2>
      <p>
        Certains de ces services traitent des données hors de l'Union
        européenne, notamment aux États-Unis et en Inde. Pour Web3Forms, ces
        transferts sont encadrés par les clauses contractuelles types de la
        Commission européenne, intégrées à son accord de traitement. Vercel
        déclare adhérer au cadre de protection des données UE-États-Unis (Data
        Privacy Framework). Pour Meta et Google, les garanties applicables sont
        décrites dans leurs politiques respectives. Vous pouvez nous demander
        des précisions sur ces garanties.
      </p>
      <p>
        Si vous préférez ne pas utiliser ces formulaires, appelez-nous au{' '}
        <a href={NAP.phoneHref}>{NAP.phoneDisplay}</a>.
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément au RGPD, vous disposez à tout moment des droits suivants :
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>droit d'accès à vos données ;</li>
        <li>droit de rectification ;</li>
        <li>droit à l'effacement (« droit à l'oubli ») ;</li>
        <li>droit à la portabilité ;</li>
        <li>droit à la limitation du traitement ;</li>
        <li>droit d'opposition au traitement ;</li>
        <li>
          droit de retirer votre consentement, sans effet sur les traitements
          déjà réalisés ;
        </li>
        <li>
          droit de définir des directives sur le sort de vos données après
          votre décès.
        </li>
      </ul>
      <p>
        Pour exercer ces droits, contactez-nous via notre{' '}
        <a href="/contact">formulaire de contact</a> ou par téléphone au{' '}
        <a href={NAP.phoneHref}>{NAP.phoneDisplay}</a>. Nous vous répondons dans
        un délai d'un mois. En cas de désaccord,
        vous pouvez introduire une réclamation auprès de la{' '}
        <a
          href="https://www.cnil.fr"
          rel="noopener noreferrer"
          target="_blank"
        >
          CNIL
        </a>
        .
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges avec le site sont chiffrés (HTTPS), et l'accès aux demandes
        est réservé aux personnes qui les traitent.
      </p>

      <h2>Cookies</h2>
      <p>
        Pour plus d'informations sur l'utilisation des cookies, consultez notre{' '}
        <a href="/cookies">politique de cookies</a>.
      </p>
    </LegalPageLayout>
  );
}
