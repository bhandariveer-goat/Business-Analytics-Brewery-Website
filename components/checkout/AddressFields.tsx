"use client";

import { SelectField, TextField } from "@/components/ui/Field";
import { US_STATES } from "@/data/shipping";
import type { Address } from "@/lib/types";

export type AddressErrors = Partial<Record<keyof Address, string>>;

export function validateAddress(a: Address): AddressErrors {
  const e: AddressErrors = {};
  if (!a.name.trim()) e.name = "Add the name of the person receiving the order.";
  if (!a.line1.trim()) e.line1 = "Add a street address.";
  if (!a.city.trim()) e.city = "Add a city.";
  if (!a.state) e.state = "Choose a state.";
  if (!/^\d{5}(-\d{4})?$/.test(a.zip.trim())) e.zip = "Use a 5-digit ZIP code, like 29577.";
  return e;
}

export function AddressFields({
  prefix,
  value,
  onChange,
  errors = {},
  onBlurField,
  stateHint,
}: {
  prefix: string;
  value: Address;
  onChange: (a: Address) => void;
  errors?: AddressErrors;
  onBlurField?: (field: keyof Address) => void;
  stateHint?: string;
}) {
  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onChange({ ...value, [k]: e.target.value });
  const blur = (k: keyof Address) => () => onBlurField?.(k);
  return (
    <div className="grid gap-4 sm:grid-cols-6">
      <TextField className="sm:col-span-6" id={`${prefix}-name`} label="Full name" autoComplete="name" value={value.name} onChange={set("name")} onBlur={blur("name")} error={errors.name} />
      <TextField className="sm:col-span-6" id={`${prefix}-line1`} label="Street address" autoComplete="address-line1" value={value.line1} onChange={set("line1")} onBlur={blur("line1")} error={errors.line1} />
      <TextField className="sm:col-span-6" id={`${prefix}-line2`} label="Apartment, suite or unit" optional autoComplete="address-line2" value={value.line2} onChange={set("line2")} />
      <TextField className="sm:col-span-3" id={`${prefix}-city`} label="City" autoComplete="address-level2" value={value.city} onChange={set("city")} onBlur={blur("city")} error={errors.city} />
      <SelectField className="sm:col-span-2" id={`${prefix}-state`} label="State" autoComplete="address-level1" value={value.state} onChange={set("state")} onBlur={blur("state")} error={errors.state} hint={stateHint}>
        <option value="">Choose…</option>
        {US_STATES.map((s) => (
          <option key={s.code} value={s.code}>
            {s.name}
          </option>
        ))}
      </SelectField>
      <TextField className="sm:col-span-1" id={`${prefix}-zip`} label="ZIP" inputMode="numeric" autoComplete="postal-code" value={value.zip} onChange={set("zip")} onBlur={blur("zip")} error={errors.zip} />
    </div>
  );
}
