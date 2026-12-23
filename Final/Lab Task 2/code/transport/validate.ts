// all the form values of the transport pass form
export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirm: string;
  terms: boolean;
};

// one error message for each field (empty = no error)
export type Errors = {
  fullName?: string;
  studentId?: string;
  email?: string;
  mobile?: string;
  route?: string;
  slot?: string;
  months?: string;
  password?: string;
  confirm?: string;
  terms?: string;
};

export const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export function validate(values: FormValues): Errors {
  const e: Errors = {};

  // name: letters and spaces only, at least 3 characters
  const name = values.fullName.trim();
  if (name.length < 3 || !/^[A-Za-z ]+$/.test(name)) {
    e.fullName = "Enter your full name (letters only)";
  }

  // id: 2 digits - 5 digits - 1 digit
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId.trim())) {
    e.studentId = "ID must look like 23-51234-1";
  }

  // email must end with @student.aiub.edu
  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email.trim().toLowerCase())) {
    e.email = "Use your AIUB student email";
  }

  // mobile: 11 digits, starts with 013 to 019
  if (!/^01[3-9]\d{8}$/.test(values.mobile.trim())) {
    e.mobile = "Enter a valid BD mobile number";
  }

  if (!ROUTES.includes(values.route)) {
    e.route = "Select a route";
  }

  if (!SLOTS.includes(values.slot)) {
    e.slot = "Choose a pickup slot";
  }

  // months: whole number from 1 to 6
  const months = Number(values.months);
  if (values.months.trim() === "" || !Number.isInteger(months) || months < 1 || months > 6) {
    e.months = "Months must be 1 to 6";
  }

  // password: 8+ characters, 1 uppercase, 1 digit
  const p = values.password;
  if (p.length < 8 || !/[A-Z]/.test(p) || !/[0-9]/.test(p)) {
    e.password = "Weak password";
  }

  if (values.confirm === "" || values.confirm !== values.password) {
    e.confirm = "Passwords do not match";
  }

  if (!values.terms) {
    e.terms = "You must accept the transport rules";
  }

  return e;
}

// password strength for the meter: 1 point each for length, uppercase, digit
export function getStrength(password: string): "weak" | "medium" | "strong" {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;

  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}
