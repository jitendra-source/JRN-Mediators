export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface Photo {
  id: string;
  imageSrc: string;
  location: GeoLocation;
  timestamp: number;
  tags: string[];
}
