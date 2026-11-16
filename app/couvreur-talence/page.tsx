import type { Metadata } from 'next';
import { VillePageLayout } from '@/components/content/VillePageLayout';
import { buildMetadata } from '@/lib/seo/metadata';
import { requirePage } from '@/lib/pages';
import { JsonLd } from '@/components/seo/JsonLd';
import { getPersonLiroySchema } from '@/lib/seo/schemas';

const PAGE = requirePage('couvreur-talence');

export const metadata: Metadata = buildMetadata({
  title: PAGE.seoTitle,
  description: PAGE.seoDescription,
  path: PAGE.path,
});

export default function Page() {
  return (
    <>
      <VillePageLayout
        content={{
          slug: PAGE.slug,
          villeSlug: 'talence',
          h1: (
            <>
              Couvreur à{' '}
              <span className="text-[var(--color-terre)]">Talence</span> depuis
              2019 — échoppes tuile canal + bâti bourgeois
            </>
          ),

          authorBlock: {
            name: 'Liroy Delsuc',
            role: 'Couvreur-zingueur, fondateur — atelier Mérignac (9 km de Talence)',
            bio: "Je couvre Talence depuis 2019, depuis mon atelier de Mérignac (9 km, 20 min). Talence est un défi patrimonial : échoppes tuile canal XIXe centre, maisons bourgeoises Thouars/Peixotto en ardoise, faîtages scellés au mortier ciment ancien qui fissurent. Sur ce bâti, mortier chaux OBLIGATOIRE (jamais ciment) pour respecter le bâti. Contexte urbain dense = gestion voirie + riverains à informer, démarches PLU et parfois ABF. Je m'en occupe.",
            badges: [
              'Depuis 2019',
              'Décennale active',
              '5/5 sur 57 avis Google',
              'Bâti patrimonial',
            ],
          },

          atelier: {
            adresse: '65 rue de Malbos',
            codePostal: '33700',
            ville: 'Mérignac',
            intro:
              "Notre atelier est à Mérignac, à 9 km (20 min) du centre de Talence via A630. Cette proximité permet une intervention urgence en 30-60 minutes en heures ouvrées, avec zinguerie sur mesure préparée à l'atelier pour les chantiers programmés.",
            horaires: [
              { jours: 'Lundi – Vendredi', heures: '6h00 – 22h00' },
              { jours: 'Samedi – Dimanche', heures: 'Urgences 7j/7' },
            ],
            mapEmbedUrl:
              'https://www.google.com/maps?q=65+rue+de+Malbos+33700+M%C3%A9rignac&output=embed',
            itineraireUrl:
              'https://www.google.com/maps/dir//65+rue+de+Malbos,+33700+M%C3%A9rignac',
          },

          heroSubtitle:
            "Couvreur-zingueur à Talence depuis 2019, atelier à Mérignac (9 km). Spécialiste bâti patrimonial : échoppes tuile canal XIXe, maisons bourgeoises Thouars/Peixotto ardoise, mortier chaux compatible bâti ancien. Intervention 30-60 min, décennale, 5/5 sur 57 avis Google.",
        contexteLocal: (
          <>
            <p>
              Talence est l'une des communes les plus denses et architecturalement
              riches de Bordeaux Métropole. Située directement au sud de
              Bordeaux, elle conserve un{' '}
              <strong>patrimoine bâti remarquable</strong> : nombreuses échoppes
              bordelaises traditionnelles, maisons bourgeoises XIXe siècle dans
              les quartiers Thouars et Peixotto, et villas plus récentes en
              limite de Pessac. Cette diversité architecturale impose à un
              couvreur talençais une grande polyvalence technique.
            </p>
            <p>
              Les <strong>toitures en tuiles canal</strong> dominent largement
              sur Talence, héritage des constructions XIXe et début XXe siècle.
              Elles demandent un savoir-faire spécifique : pression de
              nettoyage limitée à 80-100 bars, brossage manuel des zones très
              colonisées, et respect du rythme et de la pose d'origine pour ne
              pas dénaturer le caractère du bâti. Quelques toitures en{' '}
              <strong>ardoise</strong> subsistent sur des maisons de maître,
              notamment vers la Médoquine, et nécessitent une approche encore
              différente, avec une pression réduite à 60-80 bars maximum, une
              buse adaptée et un outillage spécifique.
            </p>
            <p>
              Le climat océanique de Talence est très proche de celui de
              Bordeaux centre : <strong>humidité élevée</strong>, alternance
              pluies-soleil, hivers doux. Cette météo, combinée à la densité
              des alignements d'arbres (cours de la Libération, parc Peixotto,
              campus universitaire),{' '}
              <strong>favorise le développement des mousses</strong>{' '}
              particulièrement sur les versants nord et les pans ombragés. Les
              toitures talençaises non entretenues sont colonisées en moins de
              5 ans.
            </p>
            <p>
              Nous intervenons quotidiennement à Talence en moins d'une heure
              de délai. Cette proximité permet une vraie réactivité pour les{' '}
              <strong>urgences fuite</strong> qui sont fréquentes après les
              tempêtes ou les fortes pluies d'automne : mise hors d'eau
              généralement réalisée dans les 2 à 4 heures suivant l'appel,
              devis de réparation détaillé sous 48h.
            </p>
            <p>
              Talence présente aussi un{' '}
              <strong>contexte urbain particulier</strong> : rues étroites
              dans les vieux quartiers, riverains à informer pour les
              chantiers nécessitant un échafaudage ou une nacelle. Nous gérons
              toutes les démarches administratives : déclarations préalables,
              demande d'occupation de la voirie auprès des services
              municipaux, autorisations ABF si secteur sauvegardé. L'objectif
              est de vous décharger entièrement de la logistique
              administrative et de vous livrer un chantier propre, dans les
              délais.
            </p>
          </>
        ),
        raisonsLocales: [
          {
            title: 'Expertise du bâti ancien talençais',
            description:
              "Échoppes bordelaises, maisons bourgeoises, tuiles canal traditionnelles. Nous respectons les caractéristiques du bâti d'origine sans le dénaturer.",
          },
          {
            title: 'Pression et buse adaptées par matériau',
            description:
              "Tuile canal : 80-100 bars. Ardoise : 60-80 bars. Pas de nettoyage agressif standard. C'est la garantie d'une toiture qui dure.",
          },
          {
            title: 'Couvreur de proximité à Talence',
            description:
              "Intervention urgence en 30 à 60 minutes en heures ouvrées sur toute la commune. Notre proximité géographique évite les surcoûts de déplacement.",
          },
          {
            title: 'Gestion complète des démarches administratives',
            description:
              "Déclaration préalable, occupation de voirie, ABF si nécessaire : nous nous occupons de tout pour que vous n'ayez qu'à signer.",
          },
          {
            title: 'Travail soigné en milieu urbain dense',
            description:
              "Information des voisins, protection des trottoirs, gestion des écoulements pluviaux. Le chantier ne perturbe pas votre quotidien ni celui des riverains.",
          },
          {
            title: 'Garantie décennale + assurance RC active',
            description:
              "Justificatifs d'assurance fournis avec le devis. Vous êtes protégé pendant 10 ans après réception des travaux.",
          },
        ],
        tarifsLines: [
          {
            service: 'Démoussage toiture (avec brossage manuel)',
            range: '13 – 19 €/m²',
            note: 'Tarif urbain, accessibilité parfois complexe',
          },
          {
            service: 'Démoussage + traitement hydrofuge',
            range: '19 – 28 €/m²',
            note: 'Recommandé pour le climat humide local',
          },
          {
            service: 'Nettoyage haute pression maîtrisé',
            range: '13 – 21 €/m²',
            note: 'Démoussage chimique léger inclus',
          },
          {
            service: 'Remplacement de tuiles cassées',
            range: '180 – 480 €',
            note: 'Forfait diagnostic + intervention',
          },
          {
            service: 'Réfection de faîtage scellé',
            range: '45 – 75 €/ml',
            note: 'Mortier chaux pour bâti ancien',
          },
          {
            service: 'Zinguerie complète (gouttières + descentes)',
            range: '60 – 95 €/ml',
            note: 'Zinc naturel ou prépatiné',
          },
          {
            service: "Urgence fuite 7j/7",
            range: '280 – 650 €',
            note: 'Mise hors d\u2019eau immédiate',
          },
          {
            service: 'Réfection complète tuile canal',
            range: '95 – 165 €/m²',
            note: 'Conservation matériau d\u2019origine',
          },
        ],
        reparationFuite: {
          intro: (
            <>
              <p>
                Une fuite de toiture à Talence est presque toujours une urgence
                à traiter dans les 24 à 48 heures. Sur un bâti talençais
                souvent en <strong>tuile canal traditionnelle</strong> et en
                centre urbain dense, l'eau qui passe au-delà du voligeage
                atteint vite la sous-toiture, les plafonds et les murs
                intérieurs. Nous intervenons sur Talence{' '}
                <strong>chaque jour</strong> pour des urgences fuite, avec une
                <strong> mise hors d'eau en 30 à 60 minutes</strong> en heures
                ouvrées depuis notre atelier de Mérignac (9 km).
              </p>
              <p>
                Les fuites talençaises que nous traitons le plus souvent
                concernent les <strong>faîtages scellés au mortier ciment</strong>{' '}
                qui fissurent avec les cycles gel-dégel, les{' '}
                <strong>tuiles canal cassées</strong> sur les versants nord
                exposés aux mousses du parc Peixotto et de la Médoquine, et
                les <strong>raccords zinc</strong> autour des cheminées
                d'échoppes anciennes. Nous procédons toujours en deux temps :
                sécurisation immédiate par bâche, puis devis de réparation
                détaillé sous 48h.
              </p>
            </>
          ),
          casTypiques: [
            {
              title: 'Tuile canal cassée (versant nord)',
              description:
                "Le pan nord des échoppes talençaises se charge en mousses et fragilise les tuiles. Remplacement à l'identique en récupérant les tuiles d'origine adjacentes.",
            },
            {
              title: 'Faîtage scellé fissuré',
              description:
                "Mortier ciment ancien qui fissure et laisse passer l'eau. Reprise au mortier chaux (compatible bâti ancien) sur ligne complète si nécessaire.",
            },
            {
              title: 'Raccord zinc cheminée détérioré',
              description:
                "Sur les échoppes du centre, abergement zinc fatigué après 25-30 ans. Dépose et pose d'un abergement neuf avec soudure étain sur place.",
            },
            {
              title: 'Faîtage envolé après coup de vent',
              description:
                "Sécurisation immédiate, photos + devis pour dossier assurance, réfection complète scellée chaux ou faîtage à sec selon configuration toiture.",
            },
            {
              title: 'Infiltration en sous-face de noue',
              description:
                "Diagnostic par démontage partiel de quelques tuiles pour examiner la noue. Soudure de réparation ou remplacement de la noue zinc.",
            },
            {
              title: 'Gouttière débordante / descente bouchée',
              description:
                "Nettoyage complet du circuit eaux pluviales (gouttière + descente + regard), reprise des raccords descellés, vérification des fixations.",
            },
          ],
          tarifIndicatif:
            "Mise hors d'eau : 250 – 600 € · Réparation définitive sur devis",
        },
        faqLocale: [
          {
            question: 'Intervenez-vous dans toute Talence ?',
            answer:
              "Oui, nous couvrons l'ensemble du territoire talençais : Thouars, Médoquine, Peixotto, Compostelle, ainsi que les zones limitrophes avec Pessac et Bordeaux. Tarifs identiques sur toute la commune.",
          },
          {
            question:
              'Faut-il une autorisation pour refaire sa toiture à Talence ?',
            answer:
              "Pour une réfection à l'identique (même matériau, même teinte, même pente), aucune formalité administrative n'est généralement requise. Pour un changement de matériau ou de couleur, une déclaration préalable de travaux est obligatoire. Certaines zones de Talence (proximité du parc Peixotto, abords de monuments) peuvent être soumises à l'avis de l'Architecte des Bâtiments de France. Nous vous indiquons les démarches dès le diagnostic.",
          },
          {
            question:
              'Mon échoppe bordelaise a 100 ans, pouvez-vous restaurer sa toiture traditionnelle ?',
            answer:
              "Oui, c'est même notre spécialité sur Talence. Restauration de tuile canal traditionnelle, conservation du caractère ancien, reprise des faîtages au mortier chaux, remplacement éventuel des tuiles cassées avec des modèles assortis. Nous fournissons des tuiles de récupération si nécessaire.",
          },
          {
            question:
              'Combien de temps dure un chantier de démoussage à Talence ?',
            answer:
              "Pour une toiture de maison individuelle (100 à 150 m²), comptez 1 à 2 jours selon l'accessibilité et l'état initial. Si traitement hydrofuge inclus, ajouter une demi-journée d'application + 12-24h de séchage avant test final.",
          },
          {
            question:
              "Les gouttières en zinc s'oxydent-elles dans le climat humide bordelais ?",
            answer:
              "Le zinc forme naturellement une patine protectrice (carbonate de zinc) qui le rend très résistant à l'humidité. Une gouttière zinc bien posée à Talence tient 30 à 50 ans sans entretien majeur, contrairement au PVC qui devient cassant en 10-15 ans.",
          },
          {
            question:
              'Acceptez-vous d\u2019intervenir en copropriété à Talence ?',
            answer:
              "Oui, nous intervenons fréquemment en copropriété sur Talence (résidences quartier Peixotto, Médoquine). Devis adapté au format syndic, attestations d'assurance, planning compatible AG. Acompte limité.",
          },
          {
            question:
              'Comment se passe une urgence fuite la nuit ou le week-end ?',
            answer:
              "Pour les urgences nuit/week-end, laissez un message vocal au 07 68 69 78 48. Nous rappelons en priorité absolue dès la première heure de la journée suivante avec un créneau d'intervention prioritaire. La mise hors d'eau intervient dans la matinée.",
          },
          {
            question:
              "Pourquoi mortier de chaux plutôt que mortier ciment sur mon échoppe talençaise ?",
            answer:
              "Le mortier ciment (moderne, dur) est INCOMPATIBLE avec le bâti ancien talençais : (1) il ne respire pas → humidité piégée dans les tuiles anciennes → dégradation accélérée, (2) il est plus dur que la tuile ancienne → fissuration à la moindre dilatation thermique, (3) il n'est pas ratrappable en cas de reprise. Le mortier de CHAUX (traditionnel) respire, est plus tendre que la tuile, et peut être repris ligne par ligne sans dégât. Sur un faîtage d'échoppe XIXe, chaux OBLIGATOIRE.",
          },
          {
            question:
              "Comment vérifier votre décennale avant signature ?",
            answer:
              "Nous joignons systématiquement notre attestation d'assurance décennale à chaque devis, avec ses dates de validité. Un artisan qui rechigne à fournir ce document cache probablement une décennale périmée ou absente — refusez de signer.",
          },
        ],

        // ————————————————————————————————————————————————
        // QUESTIONS À POSER À TOUT COUVREUR TALENÇAIS
        // ————————————————————————————————————————————————
        questionsCouvreur: {
          intro:
            "3 questions à poser à tout couvreur qui vous propose un devis pour Talence, particulièrement sur bâti ancien (échoppes, maisons bourgeoises).",
          items: [
            {
              question:
                "Utilisez-vous du mortier de chaux ou du mortier ciment sur mes tuiles anciennes ?",
              answer:
                "Un couvreur qui ne connait pas la différence chaux/ciment ou qui propose du ciment sur bâti ancien = danger. Nous utilisons EXCLUSIVEMENT du mortier de chaux sur les échoppes et maisons bourgeoises talençaises. Le ciment est réservé au bâti récent (après 1950) où il est adapté.",
            },
            {
              question:
                "Prenez-vous en charge la déclaration préalable et l'ABF si mon secteur est concerné ?",
              answer:
                "Certains secteurs de Talence (proximité parc Peixotto, abords monuments historiques) sont soumis à l'avis de l'Architecte des Bâtiments de France. Un couvreur sérieux prend en charge la déclaration préalable + dossier ABF. Nous constituons tous les dossiers, vous n'avez qu'à signer.",
            },
            {
              question:
                "Votre devis inclut-il tous les postes (voirie, déchets) ou reste-t-il des lignes ouvertes ?",
              answer:
                "En centre Talence dense, l'occupation temporaire de voirie et l'évacuation des déchets doivent être chiffrées. Un devis avec ligne « divers » ouverte gonfle en cours de chantier. Nos devis détaillent chaque poste — le total ne bouge pas.",
            },
          ],
        },
      }}
    />
    {/* Schema Person Liroy — E-E-A-T signal auteur */}
    <JsonLd data={getPersonLiroySchema()} />
    </>
  );
}
