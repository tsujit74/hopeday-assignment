import { useState } from "react";
import { type Destination } from "../types";

interface Props {
  initial?: Partial<Destination>;
  onSave: (data: Partial<Destination>) => void;
  onCancel: () => void;
}

export default function DestinationForm({ initial = {}, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Partial<Destination>>({
    name: initial.name || "",
    country: initial.country || "",
    description: initial.description || "",
  });

  return (
    <div className="space-y-3">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full p-2 border rounded"
      />
      <input
        placeholder="Country"
        value={form.country}
        onChange={(e) => setForm({ ...form, country: e.target.value })}
        className="w-full p-2 border rounded"
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full p-2 border rounded"
      />
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
          Cancel
        </button>
        <button
          onClick={() => onSave(form)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </div>
  );
}
