import API from "./api";
import { type Destination } from "../types";

export const getDestinations = async (): Promise<Destination[]> => {
  const res = await API.get("/destinations");
  return res.data;
};

export const createDestination = async (payload: Partial<Destination>) => {
  const res = await API.post("/destinations", payload);
  return res.data;
};
