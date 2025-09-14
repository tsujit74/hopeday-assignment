import { type Destination } from "../types";

interface Props {
  destinations: Destination[];
  value?: string;
  onChange: (val: string) => void;
  onAdd: () => void;
}

export default function DestinationSelect({ destinations, value, onChange, onAdd }: Props) {
  return (
    <div className="flex items-center gap-2">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="p-2 border rounded w-64"
      >
        <option value="">-- Select Destination --</option>
        {destinations.map((d) => (
          <option key={d._id} value={d._id}>
            {d.name} ({d.country})
          </option>
        ))}
      </select>
      <button
        onClick={onAdd}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        + Add Destination
      </button>
    </div>
  );
}
