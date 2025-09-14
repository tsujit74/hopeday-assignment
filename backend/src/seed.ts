import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db";
import { Destination } from "./models/Destination";
import { Hotel } from "./models/Hotel";

const run = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/assignment";
  await connectDB(uri);

  await Destination.deleteMany({});
  await Hotel.deleteMany({});

  const paris = await Destination.create({
    name: "Paris",
    country: "France",
    description: "Capital of France",
    coordinates: { lat: 48.8566, lon: 2.3522 },
    extras: { timezone: "CET" } // extra field
  });

  const hotel = await Hotel.create({
    name: "Hotel de Lumière",
    address: "123 Champs-Élysées, Paris",
    stars: 5,
    rating: 4.7,
    priceFrom: 200,
    destinationId: paris._id,
    roomTypes: [
      { name: "Deluxe Room", price: 250, facilities: ["Free Wi-Fi", "King Bed", "AC"] },
      { name: "Suite", price: 400, facilities: ["Mini Bar", "Jacuzzi"] }
    ],
    nearbyAttractions: [{ name: "Eiffel Tower", distance: "2.1 km" }],
    photos: [{ url: "https://tse3.mm.bing.net/th/id/OIP.cqkfsMTyIrLfFru1LNGM3gHaFj?pid=Api&P=0&h=180" }]
  });

  console.log("Seeded:", { paris, hotel });
  process.exit(0);
};

run();
