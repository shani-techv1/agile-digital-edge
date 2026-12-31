const control =
  "w-full rounded-xl border bg-white px-4 py-3 text-base text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary";

export const primaryButton =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-white px-7 py-3 text-center font-bold text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60";
export const secondaryButton =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-white/30 px-7 py-3 text-center font-bold text-white transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60";

export function Field({ label, name, hint, required, error, prefix, className = "", children }) {
  const id = `${prefix}-${name}`;
  const described = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium text-white">
        {label}
        {required ? null : <span className="font-normal text-gray-300"> (optional)</span>}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mb-2 text-sm leading-relaxed text-gray-300">
          {hint}
        </p>
      ) : null}
      {children({
        id,
        name,
        required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": described || undefined,
        className: `${control} ${error ? "border-red-400" : "border-transparent"}`,
      })}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

export function Input({ label, name, hint, required, error, prefix, className, ...rest }) {
  return (
    <Field {...{ label, name, hint, required, error, prefix, className }}>
      {(props) => <input type="text" {...props} {...rest} />}
    </Field>
  );
}

export function TextArea({ label, name, hint, required, error, prefix, className, ...rest }) {
  return (
    <Field {...{ label, name, hint, required, error, prefix, className }}>
      {(props) => <textarea {...props} {...rest} />}
    </Field>
  );
}

export function Select({ label, name, hint, required, error, prefix, className, options, ...rest }) {
  return (
    <Field {...{ label, name, hint, required, error, prefix, className }}>
      {(props) => (
        <select {...props} {...rest}>
          <option value="">Select</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function ErrorText({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-300">
      {children}
    </p>
  );
}

// Native radio buttons or checkboxes shown as cards, so keyboard and screen reader use is standard.
export function Choices({ type, name, options, selected, onSelect, error, columns = "sm:grid-cols-2 lg:grid-cols-3" }) {
  const values = [selected].flat();
  return (
    <div className={`grid gap-3 ${columns}`}>
      {options.map(({ id, label }) => {
        const checked = values.includes(id);
        return (
          <label
            key={id}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 leading-snug transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${checked ? "border-primary bg-primary/20 text-white" : "border-white/20 text-gray-200 hover:border-white/50"}`}
          >
            <input
              type={type}
              name={name}
              value={id}
              checked={checked}
              onChange={() => onSelect(id)}
              aria-describedby={error ? `rescue-${name}-error` : undefined}
              className="h-5 w-5 shrink-0 cursor-pointer accent-primary outline-none"
            />
            {label}
          </label>
        );
      })}
    </div>
  );
}

export function Honeypot({ value, onChange }) {
  return (
    <label className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      Leave this field empty
      <input name="website_hp" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" />
    </label>
  );
}
