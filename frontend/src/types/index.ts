export interface Destination {
  _id?: string;
  name?: string;
  country?: string;
  description?: string;
  [key: string]: any;
}

export interface RoomType {
  name?: string;
  price?: number;
  facilities?: string[];
  [key: string]: any;
}

export interface NearbyAttraction {
  name?: string;
  distance?: string;
  [key: string]: any;
}

export interface Photo {
  url?: string;
  [key: string]: any;
}

export interface Hotel {
  _id?: string;
  name?: string;
  address?: string;
  stars?: number;
  rating?: number;
  priceFrom?: number;
  destinationId?: string;
  roomTypes?: RoomType[];
  nearbyAttractions?: NearbyAttraction[];
  photos?: Photo[];
  [key: string]: any;
}
