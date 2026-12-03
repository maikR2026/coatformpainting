'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import 'leaflet/dist/leaflet.css';

type Props = {
  name: string;
  lat: number;
  lng: number;
  zoom: number;
  tileUrl: string;
  attribution: string;
  maxZoom: number;
  providerName: string;
  /** Static, self-hosted preview shown until the visitor opts in. */
  children: ReactNode;
};

/**
 * Privacy-conscious, lazy interactive map. Nothing is requested from the tile
 * provider until the visitor presses the button; Leaflet's JavaScript is only
 * downloaded at that moment as well.
 */
export function ServiceAreaMap({ name, lat, lng, zoom, tileUrl, attribution, maxZoom, providerName, children }: Props) {
  const [active, setActive] = useState(false);
  const [error, setError] = useState(false);
  const el = useRef<HTMLDivElement>(null);
  const osmLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`;

  useEffect(() => {
    if (!active || !el.current) return;
    let map: import('leaflet').Map | undefined;
    let cancelled = false;
    import('leaflet')
      .then((L) => {
        if (cancelled || !el.current) return;
        map = L.map(el.current, { center: [lat, lng], zoom, scrollWheelZoom: false, keyboard: true });
        L.tileLayer(tileUrl, { attribution, maxZoom }).addTo(map);
        L.circleMarker([lat, lng], { radius: 9, color: '#75602f', weight: 2, fillColor: '#a8894f', fillOpacity: 0.6 })
          .addTo(map)
          .bindTooltip(`${name} (municipal centre)`, { permanent: true, direction: 'top', offset: [0, -8] });
        el.current.focus();
      })
      .catch(() => setError(true));
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [active, lat, lng, zoom, tileUrl, attribution, maxZoom, name]);

  return (
    <figure className="border border-line bg-paper">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
        {active && !error ? (
          <div
            ref={el}
            tabIndex={0}
            role="region"
            aria-label={`Interactive map centred on ${name}. Use arrow keys to pan and plus or minus to zoom.`}
            className="absolute inset-0"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col">
            <div className="flex-1 overflow-hidden p-4 text-ink">{children}</div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ivory px-4 py-3">
              <p className="text-[0.92rem] text-muted">
                {error ? 'The interactive map could not be loaded.' : `Interactive map loads images from ${providerName}.`}
              </p>
              {!error && (
                <button type="button" className="btn btn-secondary !min-h-[2.75rem] !py-2 text-[0.95rem]" onClick={() => setActive(true)}>
                  Show interactive map
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      <figcaption className="flex flex-wrap justify-between gap-2 px-4 py-3 text-[0.92rem] text-muted">
        <span>Map centred on {name}. It shows the area we serve, not an office location.</span>
        <a className="link" href={osmLink} target="_blank" rel="noopener noreferrer">
          Open {name} in OpenStreetMap<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}
