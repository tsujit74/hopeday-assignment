import { Schema, model } from "mongoose";

const HotelSchema = new Schema(
  {
    destinationId: {
      type: Schema.Types.ObjectId,
      ref: "Destination",
      required: true,
    },
  },
  { strict: false, timestamps: true }
);

export const Hotel = model("Hotel", HotelSchema);
