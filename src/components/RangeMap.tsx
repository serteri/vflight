"use client";

import { useState } from "react";
import { business, cbd, formatPrice, places, travelFee } from "@/data/vflight";

const SCALE = 1.9; // SVG units per kilometre
const MAX = 76; // km from centre to the edge of the display

function position({ lat, lon }: { lat: number; lon: number }) {
  const east = (lon - cbd.lon) * 111.32 * Math.cos((cbd.lat * Math.PI) / 180);
  const north = (lat - cbd.lat) * 110.57;
  const km = Math.hypot(east, north);
  const bearing = (Math.round((Math.atan2(east, north) * 180) / Math.PI) + 360) % 360;
  // Places beyond the display are pinned to its edge, on the correct bearing.
  const shrink = km > MAX ? MAX / km : 1;
  return { km, bearing, x: east * shrink * SCALE, y: -north * shrink * SCALE };
}

const points = places.map((p) => ({ ...p, ...position(p) }));

/** Navigation-display view of the free travel radius around Brisbane CBD. */
export default function RangeMap({ onChange }: { onChange?: (outside: boolean) => void }) {
  const [name, setName] = useState<string | null>(null);
  const target = points.find((p) => p.name === name);
  const outside = target ? target.km > business.radiusKm : false;
  const radius = business.radiusKm * SCALE;

  function choose(next: string) {
    setName(next);
    const point = points.find((p) => p.name === next);
    if (point) onChange?.(point.km > business.radiusKm);
  }

  return (
    <div className="grid items-center gap-5 rounded-md border border-edge bg-black p-4 sm:grid-cols-[minmax(0,20rem)_1fr]">
      <svg viewBox="-160 -160 320 320" aria-hidden className="mx-auto w-full max-w-80 font-sans">
        <circle r={radius} className="fill-brand/5 stroke-brand" strokeWidth="1.5" />
        <circle r={radius / 2} fill="none" className="stroke-edge" strokeDasharray="3 5" />
        {Array.from({ length: 36 }, (_, i) => (
          <line key={i} y1={-150} y2={i % 9 === 0 ? -138 : -144} transform={`rotate(${i * 10})`} className="stroke-body/60" />
        ))}
        {["N", "E", "S", "W"].map((d, i) => (
          <text key={d} x={[0, 128, 0, -128][i]} y={[-124, 4, 132, 4][i]} textAnchor="middle" className="fill-ink text-[12px]">
            {d}
          </text>
        ))}
        <text x={4} y={-radius - 5} className="fill-brand text-[10px]">
          {business.radiusKm} km
        </text>
        {target && <line x2={target.x} y2={target.y} className="stroke-route" strokeWidth="2.5" />}
        {target && (
          <text x={target.x} y={target.y + (target.y > 0 ? 18 : -10)} textAnchor="middle" className="fill-route text-[11px]">
            {target.name}
          </text>
        )}
        <path d="M0 -8 L7 7 L0 3 L-7 7 Z" className="fill-ink" />
        {points.map((p) => (
          <g key={p.name} onClick={() => choose(p.name)} className="cursor-pointer">
            <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
            <path
              d={`M${p.x} ${p.y - 5}l5 5l-5 5l-5-5Z`}
              className={p.name === name ? "fill-route" : p.km > business.radiusKm ? "fill-caution" : "fill-active"}
            />
          </g>
        ))}
      </svg>
      <div>
        <label className="block text-sm text-ink">
          Choose your nearest area
          <select className="field" value={name ?? ""} onChange={(e) => choose(e.target.value)}>
            <option value="" disabled>
              Select an area
            </option>
            {points.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>
        <div aria-live="polite" className="mt-4 min-h-24">
          {target ? (
            <>
              <p className="text-ink tabular-nums">
                About {Math.round(target.km)} km from the CBD, bearing {String(target.bearing).padStart(3, "0")}°
              </p>
              <p className={`mt-2 font-bold ${outside ? "text-caution" : "text-active"}`}>
                {outside ? `${formatPrice(travelFee)} travel surcharge applies` : "No travel surcharge"}
              </p>
            </>
          ) : (
            <p>
              Mobile bookings within {business.radiusKm} km of Brisbane CBD have no travel surcharge. Further out it is{" "}
              {formatPrice(travelFee)}.
            </p>
          )}
        </div>
        <p className="text-xs">Straight-line estimate. We confirm the surcharge with your booking.</p>
      </div>
    </div>
  );
}
