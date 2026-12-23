type FormFieldProps = {
  label: string;
  name: string;
  type: string;
  value: string;
  error?: string;
  touched: boolean;
  onChange: (name: string, value: string) => void;
  onBlur: (name: string) => void;
  children?: React.ReactNode;
};

const inputStyles = {
  normal: "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500",
  error: "w-full rounded-lg border border-red-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500",
  valid: "w-full rounded-lg border border-green-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500",
};

export function FormField({ label, name, type, value, error, touched, onChange, onBlur, children }: FormFieldProps) {
  const showError = touched && error;
  const state = showError ? "error" : touched ? "valid" : "normal";

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={() => onBlur(name)}
        className={inputStyles[state]}
      />
      {showError && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {children}
    </div>
  );
}
