import { Schema, model } from "mongoose";

const DestinationSchema = new Schema({}, { strict: false, timestamps: true });

export const Destination = model("Destination", DestinationSchema);
