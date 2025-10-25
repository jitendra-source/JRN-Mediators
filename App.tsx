import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { type Photo, type GeoLocation } from './types';
import { CameraView } from './components/CameraView';
import { MapDisplay } from './components/MapDisplay';
import { CameraIcon, FilterIcon, ListIcon, MapIcon } from './components/Icons';
import { FilterPanel } from './components/FilterPanel';
import { PhotoDetailModal } from './components/PhotoDetailModal';
import { PhotoList } from './components/PhotoList';

const initialFilters = {
  query: '',
  startDate: '',
  endDate: '',
};

function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentLocation, setCurrentLocation] = useState<GeoLocation | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [filters, setFilters] = useState(initialFilters);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  useEffect(() => {
    navigator.geolocation.watchPosition(
      (position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setError(null);
      },
      (err) => {
        console.error("Geolocation error:", err);
        setError("Geolocation is required to use this app. Please enable it in your browser settings.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);
  
  const handleCapture = useCallback((imageSrc: string, location: GeoLocation) => {
    const newPhoto: Photo = {
      id: new Date().toISOString(),
      imageSrc,
      location,
      timestamp: Date.now(),
      tags: [],
    };
    setPhotos(prevPhotos => [...prevPhotos, newPhoto]);
    setIsCameraOpen(false);
  }, []);

  const handleUpdatePhoto = (updatedPhoto: Photo) => {
    setPhotos(prevPhotos => 
      prevPhotos.map(p => p.id === updatedPhoto.id ? updatedPhoto : p)
    );
  };

  const filteredPhotos = useMemo(() => {
    return photos.filter(photo => {
      const query = filters.query.toLowerCase().trim();
      
      const matchesQuery = query === '' || photo.tags.some(tag => tag.toLowerCase().includes(query));
      if (!matchesQuery) return false;
      
      const photoTimestamp = photo.timestamp;
      if (filters.startDate) {
        const startTimestamp = new Date(filters.startDate + 'T00:00:00').getTime();
        if (photoTimestamp < startTimestamp) return false;
      }
      if (filters.endDate) {
        const endTimestamp = new Date(filters.endDate + 'T23:59:59').getTime();
        if (photoTimestamp > endTimestamp) return false;
      }

      return true;
    }).sort((a, b) => b.timestamp - a.timestamp);
  }, [photos, filters]);

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-900 overflow-hidden">
      <header className="bg-gray-900/80 backdrop-blur-sm p-4 text-center z-20 shadow-lg flex justify-between items-center">
        <div className="w-16"></div> {/* Spacer */}
        <div className="text-center">
            <h1 className="text-2xl font-bold tracking-wider text-white">GeoPhoto Map</h1>
            <p className="text-sm text-gray-400">Capture moments in time and space</p>
        </div>
        <div className="flex items-center gap-4 w-16 justify-end">
            <button
                onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
                className="text-white bg-gray-700/50 p-2 rounded-full hover:bg-gray-600 transition-colors"
                aria-label={viewMode === 'map' ? 'Switch to list view' : 'Switch to map view'}
            >
                {viewMode === 'map' ? <ListIcon className="w-6 h-6" /> : <MapIcon className="w-6 h-6" />}
            </button>
            <button
                onClick={() => setIsFilterPanelOpen(true)}
                className="text-white bg-gray-700/50 p-2 rounded-full hover:bg-gray-600 transition-colors"
                aria-label="Open filters"
            >
                <FilterIcon className="w-6 h-6" />
            </button>
        </div>
      </header>
      
      <main className="flex-1 relative">
        {error && !currentLocation && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-gray-900/90 p-4">
              <div className="text-center bg-red-900/50 border border-red-700 p-6 rounded-lg">
                  <h2 className="text-xl font-bold text-red-300">Error</h2>
                  <p className="text-red-400 mt-2">{error}</p>
              </div>
          </div>
        )}
        
        {viewMode === 'map' ? (
            <MapDisplay 
                photos={filteredPhotos} 
                currentLocation={currentLocation} 
                onPhotoSelect={setSelectedPhoto}
            />
        ) : (
            <PhotoList
                photos={filteredPhotos}
                onPhotoSelect={setSelectedPhoto}
            />
        )}
      </main>

      {isCameraOpen && (
        <CameraView 
          onCapture={handleCapture}
          onClose={() => setIsCameraOpen(false)}
        />
      )}

      {selectedPhoto && (
        <PhotoDetailModal
            photo={selectedPhoto}
            onClose={() => setSelectedPhoto(null)}
            onUpdate={handleUpdatePhoto}
        />
      )}
      
      {isFilterPanelOpen && (
        <FilterPanel
          filters={filters}
          onFilterChange={setFilters}
          onClose={() => setIsFilterPanelOpen(false)}
          onClear={() => setFilters(initialFilters)}
        />
      )}

      {!isCameraOpen && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
            <button
            onClick={() => setIsCameraOpen(true)}
            disabled={!currentLocation}
            className="bg-blue-600 text-white rounded-full p-4 shadow-2xl hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 ease-in-out flex items-center gap-3"
            aria-label="Open camera"
            >
            <CameraIcon className="w-8 h-8" />
            <span className="font-semibold text-lg pr-2">Capture Photo</span>
            </button>
        </div>
      )}
    </div>
  );
}

export default App;
