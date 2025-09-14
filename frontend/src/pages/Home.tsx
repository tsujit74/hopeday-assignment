import { useEffect, useState } from "react";
import {type Destination, type Hotel } from "../types";
import * as destApi from "../api/destinationService";
import * as hotelApi from "../api/hotelService";
import DestinationSelect from "../components/DestinationSelect";
import Modal from "../components/Modal";
import DestinationForm from "../components/DestinationForm";
import HotelForm from "../components/HotelForm";
import HotelList from "../components/HotelList";

export default function Home() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [selectedDest, setSelectedDest] = useState<string>("");
  const [hotels, setHotels] = useState<Hotel[]>([]);

  const [showDestModal, setShowDestModal] = useState(false);
  const [showHotelModal, setShowHotelModal] = useState(false);
  const [editingHotel, setEditingHotel] = useState<Partial<Hotel> | null>(null);

  useEffect(() => {
    loadDestinations();
  }, []);

  useEffect(() => {
    if (selectedDest) loadHotels(selectedDest);
    else setHotels([]);
  }, [selectedDest]);

  const loadDestinations = async () => {
    const list = await destApi.getDestinations();
    setDestinations(list);
  };

  const createDestination = async (payload: Partial<Destination>) => {
    const saved = await destApi.createDestination(payload);
    setDestinations((prev) => [saved, ...prev]);
    setShowDestModal(false);
    setSelectedDest(saved._id || "");
  };

  const loadHotels = async (destId: string) => {
    const list = await hotelApi.getHotelsByDestination(destId);
    setHotels(list);
  };

  const createHotel = async (payload: Partial<Hotel>) => {
    const saved = await hotelApi.createHotel(payload);
    setHotels((prev) => [saved, ...prev]);
    setShowHotelModal(false);
  };

  const editHotel = (h: Partial<Hotel>) => {
    setEditingHotel(h);
    setShowHotelModal(true);
  };

  const updateHotel = async (payload: Partial<Hotel>) => {
    if (!payload._id) return;
    const updated = await hotelApi.updateHotel(payload._id, payload);
    setHotels((prev) => prev.map((h) => (h._id === updated._id ? updated : h)));
    setEditingHotel(null);
    setShowHotelModal(false);
  };

  const deleteHotel = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete hotel?")) return;
    await hotelApi.deleteHotel(id);
    setHotels((prev) => prev.filter((h) => h._id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">🌍 Travel App</h1>
        <button
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          onClick={() => setShowHotelModal(true)}
          disabled={!selectedDest}
        >
          + Add Hotel
        </button>
      </div>

      {/* Destination Selector */}
      <div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Destinations</h2>
        <DestinationSelect
          destinations={destinations}
          value={selectedDest}
          onChange={setSelectedDest}
          onAdd={() => setShowDestModal(true)}
        />
      </div>

      {/* Hotel List */}
      <div>
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Hotels</h2>
        <HotelList hotels={hotels} onEdit={editHotel} onDelete={deleteHotel} />
      </div>

      {/* Destination Modal */}
      <Modal open={showDestModal} onClose={() => setShowDestModal(false)} title="Add Destination">
        <DestinationForm onSave={createDestination} onCancel={() => setShowDestModal(false)} />
      </Modal>

      {/* Hotel Modal */}
      <Modal
        open={showHotelModal}
        onClose={() => {
          setShowHotelModal(false);
          setEditingHotel(null);
        }}
        title={editingHotel ? "Edit Hotel" : "Add Hotel"}
      >
        <HotelForm
          initial={editingHotel || {}}
          destinationId={selectedDest}
          onSave={(payload) => {
            if (editingHotel && editingHotel._id) {
              updateHotel({ ...(payload as any), _id: editingHotel._id });
            } else {
              createHotel(payload);
            }
          }}
          onCancel={() => {
            setShowHotelModal(false);
            setEditingHotel(null);
          }}
        />
      </Modal>
    </div>
  );
}
