/**
 * Constantes globales — NAP, contacts, URLs canoniques.
 * Source unique de vérité pour le NAP (Name-Address-Phone) — critique SEO local.
 * Toute variation entre site/GBP/annuaires = pénalité.
 */

export const SITE = {
  name: 'Couverture Gironde',
  /** Nom commercial affiché. Pour la raison sociale au sens juridique (EI), voir LEGAL. */
  legalName: 'Couverture Gironde',
  /**
   * Nom exact de la fiche Google Business Profile.
   * Diverge volontairement de la marque : Google impose les nom et prénom de
   * la personne physique pour valider les Local Services Ads d'un entrepreneur
   * individuel. On ne renomme PAS le site (le domaine et la requête de marque
   * « couverture gironde » sont les seuls actifs organiques qui convertissent) :
   * les deux entités sont reliées via schema.org (alternateName + sameAs).
   */
  gbpName: 'Liroy Delsuc Couvreur Bordeaux',
  url: 'https://www.couverturegironde.fr',
  locale: 'fr-FR',
  tagline:
    'Couvreur-zingueur à Bordeaux et en Gironde. Démoussage, nettoyage, réparation, urgence 7j/7.',
  /**
   * Année de création de l'entreprise, vérifiée au registre : 3 mai 2019
   * (SIREN 850 503 509). Le site affichait « depuis 2019 » à 170 endroits,
   * ce que le registre public contredit — et une page invitait même à
   * « vérifier sur les registres ». Corrigé le 2026-11-16.
   */
  foundingYear: 2019,
} as const;

export const NAP = {
  name: 'Couverture Gironde',
  streetAddress: '65 Rue de Malbos',
  postalCode: '33700',
  addressLocality: 'Mérignac',
  addressRegion: 'Nouvelle-Aquitaine',
  addressCountry: 'FR',
  // Téléphone international + version locale d'affichage
  phone: '+33768697848',
  phoneDisplay: '07 68 69 78 48',
  phoneHref: 'tel:+33768697848',
  // WhatsApp : format international sans + (0768697848 → 33768697848)
  whatsappHref: 'https://wa.me/33768697848',
  geo: {
    latitude: 44.8332,
    longitude: -0.6432,
  },
} as const;

/**
 * Identité juridique de l'exploitant.
 * « Couverture Gironde » est le nom commercial ; l'entité juridique est
 * l'entrepreneur individuel Liroy Delsuc. C'est ce nom qui figure sur la
 * fiche Google Business Profile et sur la validation Local Services Ads.
 */
export const LEGAL: {
  operatorName: string;
  legalForm: string;
  /** SIREN à 9 chiffres. `null` tant qu'il n'est pas confirmé : ne jamais l'inventer. */
  siren: string | null;
} = {
  operatorName: 'Liroy Delsuc',
  legalForm: 'entrepreneur individuel',
  // Vérifié au registre (societe.com, 2026-10-25) : SIREN 850 503 509,
  // SIRET siège 850 503 509 00018, créé le 3 mai 2019, actif.
  siren: '850503509',
};

/**
 * Clé Web3Forms — backend du formulaire de demande de devis.
 * Clé publique par design (visible côté client dans le bundle JS).
 * Le mail destinataire est configuré côté Web3Forms (non-visible côté site).
 */
export const WEB3FORMS_KEY = '8fec8ecc-b7b8-4fe4-85cd-021052e0b9ce';

export const OPENING_HOURS = {
  dayOfWeek: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
  opens: '06:00',
  closes: '22:00',
} as const;

export const SOCIAL = {
  // Fiche Google Business Profile (lien court g.page officiel).
  google: 'https://share.google/RlXzdyVol8f1t6nKO',
  // URL canonique Maps de la fiche (CID). Forme stable et résolvable par
  // Google — c'est celle qu'on met en `sameAs` pour lier l'entité du site
  // (« Couverture Gironde ») à la fiche (« Liroy Delsuc Couvreur Bordeaux »).
  googleMaps: 'https://www.google.com/maps?cid=15353739773009340295',
  // Deep-link "écrire un avis" — ouvre directement la fenêtre de rédaction
  // d'avis Google. À utiliser en CTA de sollicitation d'avis.
  googleReview: 'https://g.page/r/CYcnAtj5cBPVEAE/review',
  // Carte intégrée de la fiche GBP (footer sitewide). Le clic sur la carte
  // renvoie vers la fiche (SOCIAL.google), pas vers une simple adresse.
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.2839323614126!2d-0.6520652882571153!3d44.81577997634758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd54d91c3c0a8983%3A0xd51370f9d8022787!2sCouverture%20Gironde!5e0!3m2!1sfr!2sfr!4v1785602086514!5m2!1sfr!2sfr',
  // Ajouter d'autres profils à mesure
} as const;

export const TRUST = {
  /** Dérivé de SITE.foundingYear pour ne plus jamais diverger du registre. */
  experienceYears: new Date().getFullYear() - 2019,
  guaranteeYears: 10, // décennale
  googleRating: 5,
  // Vérifié sur fiche GBP réelle (2026-09-05) : 5,0 / 57 avis
  // ⚠️ Mettre à jour mensuellement avec le nombre exact affiché sur GBP
  googleReviewCount: 57,
  responseTimeHours: 24,
  emergencyAvailability: '7j/7',
} as const;
