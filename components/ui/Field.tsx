import type { ComponentProps, ReactNode } from "react";

type Common = {
  label: ReactNode;
  id: string;
  hint?: ReactNode;
  error?: string | null;
  optional?: boolean;
  className?: string;
};

function Label({ id, label, optional }: { id: string; label: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={id} className="mb-1.5 block text-[0.92rem] font-semibold text-navy">
      {label}
      {optional && <span className="ml-1.5 font-normal text-slate">(optional)</span>}
    </label>
  );
}

function Help({ id, hint, error }: { id: string; hint?: ReactNode; error?: string | null }) {
  return (
    <>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-error">
          {error}
        </p>
      )}
    </>
  );
}

function describedBy(id: string, hint?: ReactNode, error?: string | null) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextField({ label, id, hint, error, optional, className = "", ...input }: Common & Omit<ComponentProps<"input">, "id">) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <input
        id={id}
        name={id}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        required={!optional}
        {...input}
      />
      <Help id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextArea({ label, id, hint, error, optional, className = "", ...input }: Common & Omit<ComponentProps<"textarea">, "id">) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <textarea
        id={id}
        name={id}
        rows={4}
        className="field resize-y"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        required={!optional}
        {...input}
      />
      <Help id={id} hint={hint} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  id,
  hint,
  error,
  optional,
  className = "",
  children,
  ...select
}: Common & Omit<ComponentProps<"select">, "id">) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <select
        id={id}
        name={id}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        required={!optional}
        {...select}
      >
        {children}
      </select>
      <Help id={id} hint={hint} error={error} />
    </div>
  );
}

/** A large selectable card that wraps a native radio input. */
export function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  aside,
  disabled,
  icon,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
}) {
  return (
    <label
      className={`relative flex cursor-pointer gap-3 rounded-xl border bg-shell p-4 transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-sand ${
        checked ? "border-navy shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-driftwood hover:border-slate"
      } ${disabled ? "cursor-not-allowed opacity-55" : ""}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${checked ? "border-navy" : "border-slate"}`}
      >
        {checked && <span className="size-2.5 rounded-full bg-navy" />}
      </span>
      {icon && <span className="mt-0.5 text-navy">{icon}</span>}
      <span className="flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className="font-semibold text-navy">{title}</span>
          {aside && <span className="shrink-0 text-sm font-semibold text-navy">{aside}</span>}
        </span>
        {description && <span className="mt-0.5 block text-sm text-harbor">{description}</span>}
      </span>
    </label>
  );
}

export function Checkbox({ id, label, checked, onChange, hint }: { id: string; label: ReactNode; checked: boolean; onChange: (v: boolean) => void; hint?: ReactNode }) {
  return (
    <div className="flex gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-[18px] shrink-0 accent-navy"
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      <div>
        <label htmlFor={id} className="font-medium text-navy">
          {label}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="text-sm text-slate">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}
