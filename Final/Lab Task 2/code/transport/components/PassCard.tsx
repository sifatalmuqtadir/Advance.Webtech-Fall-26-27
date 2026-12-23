import { FEE_PER_MONTH } from "../validate";

type PassCardProps = {
  name: string;
  id: string;
  route: string;
  slot: string;
  months: number;
  onReset: () => void;
};

export function PassCard({ name, id, route, slot, months, onReset }: PassCardProps) {
  const total = FEE_PER_MONTH * months;

  return (
    <div className="w-full max-w-md rounded-2xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold text-green-700">Transport Pass Approved</h2>
      <p className="py-1">Name: {name}</p>
      <p className="py-1">Student ID: {id}</p>
      <p className="py-1">Route: {route}</p>
      <p className="py-1">Pickup Slot: {slot}</p>
      <p className="py-1">Months: {months}</p>
      <p className="mt-3 text-xl font-bold">Total Fee: {total} Tk</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
