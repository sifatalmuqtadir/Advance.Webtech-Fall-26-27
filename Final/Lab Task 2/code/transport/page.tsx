"use client";
import { useEffect, useState } from "react";
import { validate, FormValues, ROUTES, SLOTS } from "./validate";
import { FormField } from "./components/FormField";
import { StrengthMeter } from "./components/StrengthMeter";
import { PassCard } from "./components/PassCard";

const emptyForm: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirm: "",
  terms: false,
};

const selectStyles = {
  normal: "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500",
  error: "w-full rounded-lg border border-red-500 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500",
  valid: "w-full rounded-lg border border-green-500 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500",
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [lastApplication, setLastApplication] = useState("");

  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const isValid = errorCount === 0;

  const shownErrors = Object.keys(errors).filter((key) => touched[key]).length;

  useEffect(() => {
    const saved = localStorage.getItem("lastTransportPass");
    if (saved) {
      setLastApplication(saved);
    }
  }, []);

  function handleChange(name: string, value: string) {
    setValues({ ...values, [name]: value });
  }

  function handleBlur(name: string) {
    setTouched({ ...touched, [name]: true });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const allTouched: Record<string, boolean> = {};
    Object.keys(emptyForm).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    const newErrors = validate(values);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const text = `${values.fullName} (${values.studentId}), ${values.route}, ${values.months} month(s)`;
    localStorage.setItem("lastTransportPass", text);
    setLastApplication(text);
    setSubmitted(true);
  }

  function handleReset() {
    setValues(emptyForm);
    setTouched({});
    setShowPassword(false);
    setSubmitted(false);
  }

  function fieldState(name: keyof FormValues) {
    if (!touched[name]) return "normal";
    return errors[name] ? "error" : "valid";
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <PassCard
          name={values.fullName}
          id={values.studentId}
          route={values.route}
          slot={values.slot}
          months={Number(values.months)}
          onReset={handleReset}
        />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-1 text-2xl font-bold text-gray-800">AIUB Transport Pass</h1>
        <p className="mb-5 text-sm text-gray-500">Apply for a monthly bus pass</p>

        {lastApplication && (
          <p className="mb-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
            Last application: {lastApplication}
          </p>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField label="Full Name" name="fullName" type="text" value={values.fullName}
            error={errors.fullName} touched={!!touched.fullName} onChange={handleChange} onBlur={handleBlur} />

          <FormField label="Student ID" name="studentId" type="text" value={values.studentId}
            error={errors.studentId} touched={!!touched.studentId} onChange={handleChange} onBlur={handleBlur} />

          <FormField label="AIUB Email" name="email" type="email" value={values.email}
            error={errors.email} touched={!!touched.email} onChange={handleChange} onBlur={handleBlur} />

          <FormField label="Mobile" name="mobile" type="tel" value={values.mobile}
            error={errors.mobile} touched={!!touched.mobile} onChange={handleChange} onBlur={handleBlur} />

          <div>
            <label htmlFor="route" className="mb-1 block text-sm font-medium text-gray-700">Route</label>
            <select
              id="route"
              value={values.route}
              onChange={(e) => handleChange("route", e.target.value)}
              onBlur={() => handleBlur("route")}
              className={selectStyles[fieldState("route")]}
            >
              <option value="">-- Select route --</option>
              {ROUTES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            {touched.route && errors.route && <p className="mt-1 text-sm text-red-600">{errors.route}</p>}
          </div>

          <FormField label="Months" name="months" type="number" value={values.months}
            error={errors.months} touched={!!touched.months} onChange={handleChange} onBlur={handleBlur} />

          <div className="md:col-span-2">
            <p className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</p>
            <div className="flex flex-wrap gap-4">
              {SLOTS.map((s) => (
                <label key={s} className="flex items-center gap-2 text-gray-700">
                  <input
                    type="radio"
                    name="slot"
                    value={s}
                    checked={values.slot === s}
                    onChange={(e) => handleChange("slot", e.target.value)}
                    onBlur={() => handleBlur("slot")}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {s}
                </label>
              ))}
            </div>
            {touched.slot && errors.slot && <p className="mt-1 text-sm text-red-600">{errors.slot}</p>}
          </div>

          <FormField label="Password" name="password" type={showPassword ? "text" : "password"} value={values.password}
            error={errors.password} touched={!!touched.password} onChange={handleChange} onBlur={handleBlur}>
            <StrengthMeter password={values.password} />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="mt-1 text-sm text-blue-600 hover:underline"
            >
              {showPassword ? "Hide password" : "Show password"}
            </button>
          </FormField>

          <FormField label="Confirm Password" name="confirm" type={showPassword ? "text" : "password"} value={values.confirm}
            error={errors.confirm} touched={!!touched.confirm} onChange={handleChange} onBlur={handleBlur} />

          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                checked={values.terms}
                onChange={(e) => setValues({ ...values, terms: e.target.checked })}
                onBlur={() => handleBlur("terms")}
                className="h-4 w-4 accent-blue-600"
              />
              I accept the transport rules
            </label>
            {touched.terms && errors.terms && <p className="mt-1 text-sm text-red-600">{errors.terms}</p>}
          </div>
        </div>

        {shownErrors > 0 && (
          <p className="mt-5 text-sm font-medium text-orange-600">
            {shownErrors} {shownErrors === 1 ? "field needs" : "fields need"} attention
          </p>
        )}

        <button
          type="submit"
          disabled={!isValid}
          className={
            isValid
              ? "mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              : "mt-3 w-full cursor-not-allowed rounded-lg bg-gray-400 px-4 py-2 font-semibold text-white"
          }
        >
          Apply
        </button>
      </form>
    </main>
  );
}
