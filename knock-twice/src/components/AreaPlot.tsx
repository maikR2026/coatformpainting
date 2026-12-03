import { activeLocations, type Location } from '@/config/locations';

/**
 * A schematic, self-hosted plot of the service-area centre points (true relative
 * positions from the coordinates in config/locations.ts). Decorative: every
 * place name is also listed as ordinary text on the page.
 */
const B = { minLng: -80.12, maxLng: -78.45, minLat: 43.18, maxLat: 44.7 };
const W = 640;
const kx = Math.cos((44 * Math.PI) / 180);
const H = Math.round((W * (B.maxLat - B.minLat)) / ((B.maxLng - B.minLng) * kx));
const px = (lng: number) => ((lng - B.minLng) / (B.maxLng - B.minLng)) * W;
const py = (lat: number) => ((B.maxLat - lat) / (B.maxLat - B.minLat)) * H;

const poly = (pts: [number, number][], close = true) =>
  pts.map(([lat, lng], i) => `${i ? 'L' : 'M'}${px(lng).toFixed(1)} ${py(lat).toFixed(1)}`).join('') + (close ? 'Z' : '');
// Lake Ontario: rough north shore from Hamilton Harbour to Clarington, closed along the lower edge.
const ontario = poly([
  [43.18, -79.86], [43.27, -79.86], [43.30, -79.80], [43.38, -79.74], [43.44, -79.67], [43.50, -79.61], [43.55, -79.57],
  [43.60, -79.50], [43.63, -79.40], [43.67, -79.30], [43.71, -79.23], [43.76, -79.15], [43.81, -79.07], [43.84, -78.99],
  [43.86, -78.90], [43.87, -78.80], [43.89, -78.68], [43.90, -78.55], [43.91, -78.45], [43.18, -78.45],
]);
// Lake Simcoe: rough outline.
const simcoe = poly([
  [44.37, -79.68], [44.39, -79.62], [44.42, -79.58], [44.50, -79.50], [44.56, -79.42], [44.58, -79.36], [44.55, -79.27],
  [44.47, -79.18], [44.43, -79.15], [44.36, -79.20], [44.33, -79.27], [44.31, -79.37], [44.26, -79.44], [44.20, -79.49],
  [44.22, -79.53], [44.29, -79.56], [44.33, -79.61], [44.36, -79.65],
]);

export function AreaPlot({
  highlight,
  related = [],
  labelAll = false,
  zoomed = false,
  className = '',
}: {
  highlight?: string;
  related?: string[];
  labelAll?: boolean;
  /** Crop the view around the highlighted area (used in the map preview). */
  zoomed?: boolean;
  className?: string;
}) {
  const locs = activeLocations();
  const focus = zoomed && highlight ? locs.find((l) => l.slug === highlight) : undefined;
  const vb = focus ? `${px(focus.lng) - 190} ${py(focus.lat) - 118} 380 236` : `0 0 ${W} ${H}`;
  const showAll = labelAll || Boolean(focus);
  const label = (l: Location) => showAll || l.slug === highlight || related.includes(l.slug) || ['toronto', 'barrie', 'hamilton', 'oshawa', 'orillia'].includes(l.slug);
  return (
    <svg viewBox={vb} className={className} aria-hidden="true" focusable="false">
      <rect width={W} height={H} fill="none" />
      {/* graticule */}
      {[43.5, 44, 44.5].map((lat) => (
        <path key={lat} d={`M0 ${py(lat)}H${W}`} stroke="currentColor" strokeOpacity="0.08" />
      ))}
      {[-79.5, -79].map((lng) => (
        <path key={lng} d={`M${px(lng)} 0V${H}`} stroke="currentColor" strokeOpacity="0.08" />
      ))}
      {/* Approximate, schematic shorelines for orientation only. */}
      <path d={ontario} fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <path d={simcoe} fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
      <text x={px(-79.33)} y={py(44.4)} textAnchor="middle" className="fill-current" opacity="0.4" fontSize="13" fontStyle="italic" fontFamily="var(--font-serif)">
        Lake Simcoe
      </text>
      <text x={px(-79.2)} y={py(43.42)} textAnchor="middle" className="fill-current" opacity="0.4" fontSize="15" fontStyle="italic" fontFamily="var(--font-serif)">
        Lake Ontario
      </text>
      {highlight &&
        (() => {
          const h = locs.find((l) => l.slug === highlight);
          if (!h) return null;
          return related
            .map((s) => locs.find((l) => l.slug === s))
            .filter(Boolean)
            .map((r) => <path key={r!.slug} d={`M${px(h.lng)} ${py(h.lat)}L${px(r!.lng)} ${py(r!.lat)}`} stroke="var(--color-brass)" strokeOpacity="0.45" strokeDasharray="2 5" />);
        })()}
      {locs.map((l) => {
        const isH = l.slug === highlight;
        const isR = related.includes(l.slug);
        const x = px(l.lng);
        const y = py(l.lat);
        return (
          <g key={l.slug}>
            {isH && <circle cx={x} cy={y} r="16" fill="var(--color-brass)" opacity="0.18" />}
            <circle
              cx={x}
              cy={y}
              r={isH ? 7 : l.group === 'gta' ? 4.2 : 4.2}
              fill={isH ? 'var(--color-brass)' : l.group === 'gta' ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth={l.group === 'gta' ? 0 : 1.6}
              opacity={isH || isR || !highlight ? 1 : 0.55}
            />
            {label(l) && (
              <text
                x={x + (isH ? 13 : 9)}
                y={y + 4.5}
                fontSize={isH ? 17 : 12.5}
                fontWeight={isH ? 700 : 400}
                fontFamily="var(--font-sans)"
                className="fill-current"
                opacity={isH ? 1 : 0.85}
              >
                {l.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function AreaLegend() {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] text-muted">
      <span className="flex items-center gap-2">
        <svg width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="4.2" fill="currentColor" /></svg>
        GTA municipality
      </span>
      <span className="flex items-center gap-2">
        <svg width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        Nearby community outside the GTA
      </span>
      <span>Dots mark municipal centre points, not offices.</span>
    </p>
  );
}
