import { Request, Response } from "express";
import { Destination } from "../models/Destination";

/* Create a destination (dynamic fields allowed) */
export const addDestination = async (req: Request, res: Response) => {
  try {
    const dest = new Destination(req.body);
    await dest.save();
    res.status(201).json(dest);
  } catch (err) {
    res.status(500).json({ error: "Could not add destination", details: err });
  }
};

export const getDestinations = async (_req: Request, res: Response) => {
  try {
    const list = await Destination.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch destinations", details: err });
  }
};
