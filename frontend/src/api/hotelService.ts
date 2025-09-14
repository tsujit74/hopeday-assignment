import API from "./api";
import { type Hotel } from "../types";

export const getHotelsByDestination = async (destinationId: string): Promise<Hotel[]> => {
  const res = await API.get(`/hotels/destination/${destinationId}`);
  return res.data;
};

export const createHotel = async (payload: Partial<Hotel>) => {
  const res = await API.post("/hotels", payload);
  return res.data;
};

export const updateHotel = async (id: string, payload: Partial<Hotel>) => {
  const res = await API.put(`/hotels/${id}`, payload);
  return res.data;
};

export const deleteHotel = async (id: string) => {
  const res = await API.delete(`/hotels/${id}`);
  return res.data;
};
