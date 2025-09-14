import { useState } from "react";
import { type Hotel } from "../types";

interface Props {
  initial?: Partial<Hotel>;
  destinationId: string;
  onSave: (data: Partial<Hotel>) => void;
  onCancel: () => void;
}

export default function HotelForm({ initial = {}, destinationId, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Partial<Hotel>>({
    name: initial.name || "",
    address: initial.address || "",
    stars: initial.stars || 3,
    rating: initial.rating || 0,
    priceFrom: initial.priceFrom || 0,
    roomTypes: initial.roomTypes || [],
    photos: initial.photos || [],
    nearbyAttractions: initial.nearbyAttractions || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation
  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name?.toString().trim()) errs.name = "Hotel name is required.";
    if (!form.address?.toString().trim()) errs.address = "Address is required.";
    if ((form.stars ?? 0) < 1 || (form.stars ?? 0) > 5)
      errs.stars = "Stars must be between 1 and 5.";
    if ((form.priceFrom ?? 0) < 0) errs.priceFrom = "Price must be positive.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Rooms
  const addRoom = () => {
    setForm({
      ...form,
      roomTypes: [...(form.roomTypes || []), { name: "", price: 0 }],
    });
  };
  const updateRoom = (index: number, key: string, value: any) => {
    const rt = [...(form.roomTypes || [])];
    (rt[index] as any)[key] = value;
    setForm({ ...form, roomTypes: rt });
  };

  // Photos
  const addPhoto = () => {
    setForm({
      ...form,
      photos: [...(form.photos || []), { url: "" }],
    });
  };
  const updatePhoto = (index: number, value: string) => {
    const ph = [...(form.photos || [])];
    (ph[index] as any).url = value;
    setForm({ ...form, photos: ph });
  };

  // Attractions
  const addAttraction = () => {
    setForm({
      ...form,
      nearbyAttractions: [
        ...(form.nearbyAttractions || []),
        { name: "", distance: "" },
      ],
    });
  };
  const updateAttraction = (index: number, key: string, value: any) => {
    const na = [...(form.nearbyAttractions || [])];
    (na[index] as any)[key] = value;
    setForm({ ...form, nearbyAttractions: na });
  };

  // Save
  const handleSave = () => {
    if (!validate()) return;
    onSave({ ...form, destinationId });
  };

  return (
    <div className="space-y-4">
      {/* Hotel Name */}
      <div>
        <label className="block mb-1 font-medium">Hotel Name</label>
        <input
          placeholder="Hotel Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-2 border rounded"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      {/* Address */}
      <div>
        <label className="block mb-1 font-medium">Address</label>
        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full p-2 border rounded"
        />
        {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
      </div>

      {/* Stars */}
      <div>
        <label className="block mb-1 font-medium">Stars</label>
        <input
          type="number"
          placeholder="Stars (1-5)"
          value={form.stars}
          onChange={(e) => setForm({ ...form, stars: Number(e.target.value) })}
          className="w-full p-2 border rounded"
          min={1}
          max={5}
        />
        {errors.stars && <p className="text-red-500 text-sm">{errors.stars}</p>}
      </div>

      {/* Rating */}
      <div>
        <label className="block mb-1 font-medium">Rating</label>
        <input
          type="number"
          step="0.1"
          placeholder="Rating (0-5)"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
          className="w-full p-2 border rounded"
          min={0}
          max={5}
        />
      </div>

      {/* Price */}
      <div>
        <label className="block mb-1 font-medium">Starting Price</label>
        <input
          type="number"
          placeholder="Price From"
          value={form.priceFrom}
          onChange={(e) => setForm({ ...form, priceFrom: Number(e.target.value) })}
          className="w-full p-2 border rounded"
        />
        {errors.priceFrom && (
          <p className="text-red-500 text-sm">{errors.priceFrom}</p>
        )}
      </div>

      {/* Room Types */}
      <div>
        <h4 className="font-semibold mb-2">Room Types</h4>
        <button
          type="button"
          onClick={addRoom}
          className="mb-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
        >
          + Add Room
        </button>
        <div className="space-y-2">
          {(form.roomTypes || []).map((r, idx) => (
            <div key={idx} className="border p-2 rounded space-y-2">
              <input
                placeholder="Room Name"
                value={(r as any).name || ""}
                onChange={(e) => updateRoom(idx, "name", e.target.value)}
                className="w-full p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Price"
                value={(r as any).price || 0}
                onChange={(e) => updateRoom(idx, "price", Number(e.target.value))}
                className="w-full p-2 border rounded"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Photos */}
      <div>
        <h4 className="font-semibold mb-2">Photos</h4>
        <button
          type="button"
          onClick={addPhoto}
          className="mb-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
        >
          + Add Photo
        </button>
        <div className="space-y-2">
          {(form.photos || []).map((p, idx) => (
            <input
              key={idx}
              placeholder="Photo URL"
              value={(p as any).url || ""}
              onChange={(e) => updatePhoto(idx, e.target.value)}
              className="w-full p-2 border rounded"
            />
          ))}
        </div>
      </div>

      {/* Nearby Attractions */}
      <div>
        <h4 className="font-semibold mb-2">Nearby Attractions</h4>
        <button
          type="button"
          onClick={addAttraction}
          className="mb-2 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
        >
          + Add Attraction
        </button>
        <div className="space-y-2">
          {(form.nearbyAttractions || []).map((a, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                placeholder="Attraction Name"
                value={(a as any).name || ""}
                onChange={(e) => updateAttraction(idx, "name", e.target.value)}
                className="w-1/2 p-2 border rounded"
              />
              <input
                placeholder="Distance"
                value={(a as any).distance || ""}
                onChange={(e) => updateAttraction(idx, "distance", e.target.value)}
                className="w-1/2 p-2 border rounded"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          type="button"
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          type="button"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Hotel
        </button>
      </div>
    </div>
  );
}
