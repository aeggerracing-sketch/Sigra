import type { ComponentProps } from "react";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  hint?: string;
  error?: string;
};

const control =
  "min-h-12 w-full rounded-[2px] border-2 bg-pit px-4 text-chalk placeholder:text-chalk/50 focus:border-signal aria-[invalid=true]:border-signal";

/** Labelled text input with an optional hint and error, wired with aria-describedby. */
export function Field({ id, label, hint, error, className = "", ...props }: FieldProps & { id: string }) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {props.required ? <span className="text-signal"> *</span> : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className={`${control} ${error ? "" : "border-chalk/40"}`}
        {...props}
      />
      {hint ? (
        <p id={hintId} className="text-sm text-chalk/80">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm font-semibold text-signal">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type SelectProps = ComponentProps<"select"> & { id: string; label: string; options: readonly string[] };

export function SelectField({ id, label, options, className = "", ...props }: SelectProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <select id={id} className={`${control} border-chalk/40`} {...props}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

type TextAreaProps = ComponentProps<"textarea"> & { id: string; label: string };

export function TextAreaField({ id, label, className = "", ...props }: TextAreaProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <textarea id={id} rows={4} className={`${control} border-chalk/40 py-3`} {...props} />
    </div>
  );
}
