"use client";

import { useState } from "react";
import { business, formatPrice, travelFee } from "@/data/vflight";
import type { Suburb } from "@/lib/suburbs";
import SuburbSearch from "./SuburbSearch";

const SCALE = 1.9; // SVG units per kilometre
const MAX = 76; // km from centre to the edge of the display

/** Navigation-display view of the free travel radius around Brisbane CBD. */
export default function RangeMap() {
  const [target, setTarget] = useState<Suburb | null>(null);
  const radius = business.radiusKm * SCALE;
  // Places beyond the display are pinned to its edge, on the correct bearing.
  const shrink = target && target.km > MAX ? MAX / target.km : 1;
  const x = target ? target.east * shrink * SCALE : 0;
  const y = target ? -target.north * shrink * SCALE : 0;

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
        <path d="M0 -8 L7 7 L0 3 L-7 7 Z" className="fill-ink" />
        {target && (
          <g>
            <line x2={x} y2={y} className="stroke-route" strokeWidth="2.5" />
            <path d={`M${x} ${y - 6}l6 6l-6 6l-6-6Z`} className={target.outside ? "fill-caution" : "fill-active"} />
            <text x={Math.max(-100, Math.min(100, x))} y={y + (y > 0 ? 18 : -11)} textAnchor="middle" className="fill-route text-[11px]">
              {target.name}
            </text>
          </g>
        )}
      </svg>
      <div>
        <SuburbSearch value={target} onChange={setTarget} />
        <div aria-live="polite" className="mt-4 min-h-24">
          {target ? (
            <>
              <p className="text-ink tabular-nums">
                About {Math.round(target.km)} km from the CBD, bearing {String(target.bearing).padStart(3, "0")}°
              </p>
              <p className={`mt-2 font-bold ${target.outside ? "text-caution" : "text-active"}`}>
                {target.outside ? `${formatPrice(travelFee)} travel surcharge applies` : "No travel surcharge"}
              </p>
            </>
          ) : (
            <p>
              Mobile bookings within {business.radiusKm} km of Brisbane CBD have no travel surcharge. Further out it is{" "}
              {formatPrice(travelFee)}.
            </p>
          )}
        </div>
        <p className="text-xs">Straight-line distance to the suburb centre. We confirm the surcharge with your booking.</p>
      </div>
    </div>
  );
}
