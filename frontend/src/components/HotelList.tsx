import { type Hotel } from "../types";

interface Props {
  hotels: Hotel[];
  onEdit: (h: Hotel) => void;
  onDelete: (id?: string) => void;
}

export default function HotelList({ hotels, onEdit, onDelete }: Props) {
  if (!hotels.length) return <div className="text-gray-600">No hotels available.</div>;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {hotels.map((h) => (
        <div
          key={h._id}
          className="bg-white border rounded-xl shadow-sm p-5 space-y-4"
        >
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold">{h.name}</h3>
              <p className="text-gray-600">{h.address}</p>
              <p className="text-yellow-500 font-semibold">
                ⭐ {h.stars} Stars &nbsp; | &nbsp; Rating: {h.rating || "N/A"}
              </p>
              <p className="text-green-600 font-bold">From ${h.priceFrom}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => onEdit(h)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(h._id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>

          {/* Photos */}
          {h.photos?.length ? (
            <div className="grid grid-cols-2 gap-2">
              {h.photos.map((p: any, idx: number) => (
                <img
                  key={idx}
                  src={p.url}
                  alt={h.name}
                  className="rounded-lg w-full h-32 object-cover"
                />
              ))}
            </div>
          ) : null}

          {/* Room Types */}
          {h.roomTypes?.length ? (
            <div>
              <h4 className="font-semibold mb-2">Room Types:</h4>
              <ul className="space-y-2">
                {h.roomTypes.map((r: any, idx: number) => (
                  <li
                    key={idx}
                    className="p-2 border rounded bg-gray-50 flex justify-between"
                  >
                    <span>{r.name}</span>
                    <span className="text-green-600 font-medium">${r.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Nearby Attractions */}
          {h.nearbyAttractions?.length ? (
            <div>
              <h4 className="font-semibold mb-2">Nearby Attractions:</h4>
              <ul className="list-disc list-inside text-gray-700">
                {h.nearbyAttractions.map((a: any, idx: number) => (
                  <li key={idx}>
                    {a.name} – {a.distance}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
