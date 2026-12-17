'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { NAP } from '@/lib/constants';
import { cn } from '@/lib/utils';

type CarteGoogleProps = {
  src: string;
  title: string;
  /** Hauteur et dimensions, appliquées au bouton comme à la carte. */
  className?: string;
};

/**
 * Carte Google Maps chargée uniquement au clic.
 *
 * Google peut déposer des cookies dès le chargement de l'iframe : tant que le
 * visiteur n'a pas cliqué, aucune requête ne part vers Google. Le choix n'est
 * pas mémorisé (aucun stockage côté navigateur). Toute carte Google du site
 * doit passer par ce composant, sinon la page /cookies devient inexacte.
 */
export function CarteGoogle({ src, title, className }: CarteGoogleProps) {
  const [visible, setVisible] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Le bouton disparaît au clic : on rend le focus à la carte (clavier).
  useEffect(() => {
    if (visible) iframeRef.current?.focus({ preventScroll: true });
  }, [visible]);

  if (visible) {
    return (
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
        className={cn('block w-full border-0', className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center gap-2.5 p-4 text-center bg-[var(--color-creme)] text-[var(--color-ardoise)]',
        className,
      )}
    >
      <span className="text-[0.875rem] font-semibold">
        {NAP.streetAddress}, {NAP.postalCode} {NAP.addressLocality}
      </span>
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full bg-[var(--color-ardoise)] text-white text-[0.875rem] font-semibold cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-terre)]"
      >
        <MapPin className="w-4 h-4" aria-hidden="true" />
        Afficher la carte
      </button>
      <span className="text-[0.75rem] text-[var(--color-gris-600)]">
        Google Maps peut déposer des cookies.{' '}
        <a href="/cookies" className="underline">
          En savoir plus
        </a>
      </span>
    </div>
  );
}
