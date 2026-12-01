import { business, cbd } from "@/data/vflight";

/** [name, postcode, state, latitude, longitude], as stored in src/data/suburbs.json. */
export type SuburbRow = (string | number)[];

export type Suburb = {
  name: string;
  postcode: string;
  /** Unique display value, e.g. "Chermside QLD 4032". */
  label: string;
  /** Straight-line distance from Brisbane CBD. */
  km: number;
  bearing: number;
  east: number;
  north: number;
  /** True when the travel surcharge applies. */
  outside: boolean;
};

export function toSuburb([name, postcode, state, lat, lon]: SuburbRow): Suburb {
  const east = (Number(lon) - cbd.lon) * 111.32 * Math.cos((cbd.lat * Math.PI) / 180);
  const north = (Number(lat) - cbd.lat) * 110.57;
  const km = Math.hypot(east, north);
  return {
    name: String(name),
    postcode: String(postcode),
    label: `${name} ${state} ${postcode}`,
    km,
    bearing: (Math.round((Math.atan2(east, north) * 180) / Math.PI) + 360) % 360,
    east,
    north,
    outside: km > business.radiusKm,
  };
}

/** Matches the start of a postcode, or words in a suburb name. Closer and earlier matches come first. */
export function searchSuburbs(suburbs: Suburb[], query: string, limit = 8) {
  const q = query.trim().toLowerCase().replace(/\s+/g, " ");
  if (q.length < 2) return [];
  const rank = (s: Suburb) => {
    if (/^\d+$/.test(q)) return s.postcode.startsWith(q) ? 0 : -1;
    const label = s.label.toLowerCase();
    if (s.name.toLowerCase() === q || label === q) return 0;
    if (label.startsWith(q)) return 1;
    return ` ${label}`.includes(` ${q}`) ? 2 : -1;
  };
  return suburbs
    .map((suburb) => ({ suburb, score: rank(suburb) }))
    .filter((m) => m.score >= 0)
    .sort((a, b) => a.score - b.score || a.suburb.km - b.suburb.km)
    .slice(0, limit)
    .map((m) => m.suburb);
}
