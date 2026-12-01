import { CircleCheck, MapPin, TriangleAlert } from "lucide-react";
import { business, formatPrice, travelFee } from "@/data/vflight";
import type { Suburb } from "@/lib/suburbs";
import FormField from "./FormField";
import SuburbSearch from "./SuburbSearch";

type Props = {
  mobile: boolean;
  suburb: Suburb | null;
  onSuburbChange: (suburb: Suburb | null) => void;
  errors: Record<string, string>;
};

export default function ServiceArea({ mobile, suburb, onSuburbChange, errors }: Props) {
  if (!mobile) {
    return (
      <p className="flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 p-4 font-bold text-green-800">
        <MapPin className="size-5 shrink-0" aria-hidden />
        At VFLIGHT Brisbane Base — $0 travel fee
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <SuburbSearch value={suburb} onChange={onSuburbChange} error={errors.suburb} light />

      <div aria-live="polite">
        {suburb &&
          (suburb.outside ? (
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

      <FormField name="address" label="Street Address" error={errors.address} optional light>
        {(c) => <input {...c} type="text" autoComplete="street-address" maxLength={200} />}
      </FormField>
    </div>
  );
}
