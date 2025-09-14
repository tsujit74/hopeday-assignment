import { Request, Response } from "express";
import { Hotel } from "../models/Hotel";

/* Add hotel - accepts nested structures in body (roomTypes, nearbyAttractions, photos...) */
export const addHotel = async (req: Request, res: Response) => {
  try {
    const hotel = new Hotel(req.body);
    await hotel.save();
    res.status(201).json(hotel);
  } catch (err) {
    res.status(500).json({ error: "Could not add hotel", details: err });
  }
};

/* Get hotels by destination id */
export const getHotelsByDestination = async (req: Request, res: Response) => {
  try {
    const { destinationId } = req.params;
    const hotels = await Hotel.find({ destinationId }).sort({ createdAt: -1 });
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch hotels", details: err });
  }
};

/* Get single hotel */
export const getHotelById = async (req: Request, res: Response) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch hotel", details: err });
  }
};

/* Update hotel (partial/dynamic allowed) */
export const updateHotel = async (req: Request, res: Response) => {
  try {
    const updated = await Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Could not update hotel", details: err });
  }
};

/* Delete hotel */
export const deleteHotel = async (req: Request, res: Response) => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Could not delete hotel", details: err });
  }
};
