import React from 'react';
import { Photo } from '../types';

interface PhotoListProps {
  photos: Photo[];
  onPhotoSelect: (photo: Photo) => void;
}

export const PhotoList: React.FC<PhotoListProps> = ({ photos, onPhotoSelect }) => {
    if (photos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 p-4 text-center">
                <p className="text-lg font-semibold">No Photos Found</p>
                <p className="text-sm">Try adjusting your filters or capturing new moments!</p>
            </div>
        )
    }

    return (
        <div className="h-full overflow-y-auto p-4 bg-gray-800">
            <ul className="space-y-4">
                {photos.map(photo => (
                    <li key={photo.id} onClick={() => onPhotoSelect(photo)} className="cursor-pointer bg-gray-900 rounded-lg shadow-md hover:shadow-xl hover:bg-gray-700 transition-all overflow-hidden flex items-center h-28">
                        <img src={photo.imageSrc} alt="Photo thumbnail" className="w-28 h-28 object-cover flex-shrink-0" />
                        <div className="p-3 text-sm flex-grow overflow-hidden">
                            <p className="font-semibold text-white truncate">{new Date(photo.timestamp).toLocaleDateString()}</p>
                            <p className="text-gray-400">{new Date(photo.timestamp).toLocaleTimeString()}</p>
                            <div className="mt-2 flex flex-wrap gap-1">
                                {photo.tags.slice(0, 3).map(tag => (
                                    <span key={tag} className="bg-blue-800 text-blue-200 text-xs px-2 py-0.5 rounded-full">{tag}</span>
                                ))}
                                {photo.tags.length > 3 && <span className="text-gray-500 text-xs">...</span>}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};
