type Props = {
  name: string;
  label: string;
  error?: string;
  optional?: boolean;
  /** Use on light backgrounds. */
  light?: boolean;
  children: (control: {
    id: string;
    name: string;
    className: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => React.ReactNode;
};

export default function FormField({ name, label, error, optional, light, children }: Props) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className={`text-sm font-medium ${light ? "text-slate-900" : "text-ink"}`}>
        {label}
        {optional && <span className={`ml-1 ${light ? "text-slate-600" : "text-body"}`}>(optional)</span>}
      </label>
      {children({
        id,
        name,
        className: light ? "field field-light" : "field",
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className={`mt-1 text-sm ${light ? "text-red-700" : "text-warning"}`}>
          {error}
        </p>
      )}
    </div>
  );
}
