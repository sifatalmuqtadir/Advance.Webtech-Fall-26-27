import { getStrength } from "../validate";

const barStyles = {
  weak: "h-2 w-1/3 rounded-full bg-red-500",
  medium: "h-2 w-2/3 rounded-full bg-yellow-400",
  strong: "h-2 w-full rounded-full bg-green-500",
};

const labels = {
  weak: "Weak",
  medium: "Medium",
  strong: "Strong",
};

export function StrengthMeter({ password }: { password: string }) {
  if (password === "") {
    return null;
  }

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className={barStyles[strength]}></div>
      </div>
      <p className="mt-1 text-xs text-gray-500">Strength: {labels[strength]}</p>
    </div>
  );
}
