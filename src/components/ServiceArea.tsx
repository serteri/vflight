import { CircleCheck, MapPin, TriangleAlert } from "lucide-react";
import { business, formatPrice, places, travelFee } from "@/data/vflight";
import FormField from "./FormField";

type Props = {
  mobile: boolean;
  area: string;
  onAreaChange: (area: string) => void;
  errors: Record<string, string>;
};

const groups = [
  { outside: false, label: `Within ${business.radiusKm}km of Brisbane CBD ($0 travel fee)` },
  { outside: true, label: `Outside ${business.radiusKm}km of Brisbane CBD (+${formatPrice(travelFee)} travel fee)` },
];

export default function ServiceArea({ mobile, area, onAreaChange, errors }: Props) {
  if (!mobile) {
    return (
      <p className="flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 p-4 font-bold text-green-800">
        <MapPin className="size-5 shrink-0" aria-hidden />
        At VFLIGHT Brisbane Base — $0 travel fee
      </p>
    );
  }

  const place = places.find((p) => p.name === area);

  return (
    <div className="space-y-4">
      <FormField name="area" label="Your nearest area" error={errors.area} light>
        {(c) => (
          <select {...c} value={area} onChange={(e) => onAreaChange(e.target.value)} required>
            <option value="" disabled>
              Select an area
            </option>
            {groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {places
                  .filter((p) => p.outside === group.outside)
                  .map((p) => (
                    <option key={p.name}>{p.name}</option>
                  ))}
              </optgroup>
            ))}
          </select>
        )}
      </FormField>

      <div aria-live="polite">
        {place &&
          (place.outside ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-900">
              <TriangleAlert className="size-4" aria-hidden />
              Outside {business.radiusKm}km · +{formatPrice(travelFee)} Travel Fee
            </p>
          ) : (
            <p className="inline-flex items-center gap-2 rounded-full border border-green-300 bg-green-50 px-3 py-1.5 text-sm font-bold text-green-800">
              <CircleCheck className="size-4" aria-hidden />
              Within {business.radiusKm}km · Free Mobile Setup
            </p>
          ))}
      </div>

      <FormField name="address" label="Suburb / Street Address" error={errors.address} optional light>
        {(c) => <input {...c} type="text" autoComplete="street-address" maxLength={200} />}
      </FormField>
    </div>
  );
}
