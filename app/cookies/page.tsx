import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/content/LegalPageLayout';
import { buildMetadata } from '@/lib/seo/metadata';
import { requirePage } from '@/lib/pages';
import { SITE } from '@/lib/constants';

const PAGE = requirePage('cookies');

export const metadata: Metadata = buildMetadata({
  title: PAGE.seoTitle,
  description: PAGE.seoDescription,
  path: PAGE.path,
});

export default function Page() {
  return (
    <LegalPageLayout
      slug={PAGE.slug}
      title="Politique de cookies"
      updatedAt="2026-12-17"
    >
      <p>
        Le site {SITE.url.replace('https://', '')} ne dépose lui-même
        aucun cookie. Seules les cartes Google Maps, si vous choisissez de les
        afficher, peuvent en utiliser. Cette page explique leur fonctionnement
        et comment les contrôler.
      </p>

      <h2>Qu'est-ce qu'un cookie ?</h2>
      <p>
        Un cookie est un petit fichier texte déposé par un site web sur votre
        appareil (ordinateur, smartphone). Il peut servir à se souvenir de vos
        préférences, à mesurer la fréquentation du site ou à proposer des
        contenus personnalisés.
      </p>

      <h2>Cookies utilisés sur ce site</h2>
      <h3>Cookies déposés par Couverture Gironde</h3>
      <p>
        Aucun. Le site n'utilise ni cookie de session, ni cookie publicitaire,
        ni outil de mesure d'audience, ni pixel de réseau social.
      </p>

      <h3>Cartes Google Maps</h3>
      <p>
        Une carte Google Maps est intégrée au pied de page et à certaines pages
        du site. Elle ne se charge que si vous cliquez sur « Afficher la
        carte » : sans ce clic, rien n'est envoyé à Google. Votre choix n'est
        pas mémorisé et vous sera redemandé à chaque chargement de page. Si
        vous affichez la carte, Google reçoit votre adresse IP et des informations
        sur votre navigateur, et peut déposer ou lire ses propres cookies,
        notamment si vous êtes connecté à un compte Google. Nous n'avons pas
        accès à ces informations. Pour en savoir plus, consultez la{' '}
        <a
          href="https://policies.google.com/technologies/cookies?hl=fr"
          rel="noopener noreferrer"
          target="_blank"
        >
          page de Google sur les cookies
        </a>
        .
      </p>

      <h3>Publicités Facebook et Instagram</h3>
      <p>
        Nous diffusons des publicités sur Facebook et Instagram, mais leurs
        formulaires s'ouvrent directement dans ces applications : aucun traceur
        de Meta n'est installé sur notre site. Les données que vous nous
        transmettez par ce biais sont décrites dans notre{' '}
        <a href="/politique-confidentialite">politique de confidentialité</a>.
      </p>

      <h2>Contrôle des cookies</h2>
      <p>
        Vous pouvez à tout moment configurer votre navigateur pour bloquer ou
        supprimer les cookies, y compris ceux de Google. Les principales procédures :
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <a
            href="https://support.google.com/chrome/answer/95647"
            rel="noopener noreferrer"
            target="_blank"
          >
            Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/fr/kb/protection-renforcee-contre-pistage-firefox-ordinateur"
            rel="noopener noreferrer"
            target="_blank"
          >
            Firefox
          </a>
        </li>
        <li>
          <a
            href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac"
            rel="noopener noreferrer"
            target="_blank"
          >
            Safari
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/fr-fr/microsoft-edge/supprimer-les-cookies-dans-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            rel="noopener noreferrer"
            target="_blank"
          >
            Edge
          </a>
        </li>
      </ul>
      <p>
        Le blocage des cookies n'empêche ni de consulter le site, ni d'envoyer
        une demande de devis. Seules les cartes peuvent ne plus s'afficher
        correctement.
      </p>
    </LegalPageLayout>
  );
}
