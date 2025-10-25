import React from 'react';
import { type Photo, type GeoLocation } from '../types';
import { MarkerIcon } from './Icons';

interface MapDisplayProps {
  photos: Photo[];
  currentLocation: GeoLocation | null;
  onPhotoSelect: (photo: Photo) => void;
}

// Simple hash function to get a deterministic "random" position for a photo ID
const pseudoRandomPosition = (id: string, bounds: { width: number, height: number }) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    const char = id.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  const x = Math.abs(hash) % 80 + 10; // 10% to 90%
  const y = Math.abs(id.charCodeAt(0) * hash) % 80 + 10; // 10% to 90%
  
  return { top: `${y}%`, left: `${x}%` };
};

export const MapDisplay: React.FC<MapDisplayProps> = ({ photos, currentLocation, onPhotoSelect }) => {
  return (
    <div className="relative w-full h-full bg-gray-800 overflow-hidden">
      <img src="https://picsum.photos/seed/map/1200/800" alt="Map background" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

      {photos.map((photo) => {
        const position = pseudoRandomPosition(photo.id, { width: 100, height: 100 });
        return (
          <button
            key={photo.id}
            onClick={() => onPhotoSelect(photo)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 text-red-500 hover:text-red-400 transition-transform hover:scale-110 focus:outline-none"
            style={position}
            aria-label={`View photo taken at ${new Date(photo.timestamp).toLocaleString()}`}
          >
            <MarkerIcon className="w-8 h-8 drop-shadow-lg" />
          </button>
        );
      })}

      {currentLocation && (
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          title={`Your current location: ${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}`}
        >
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
          <div className="w-8 h-8 bg-blue-500 rounded-full absolute animate-ping opacity-50"></div>
        </div>
      )}
    </div>
  );
};
