import React, { useState, KeyboardEvent } from 'react';
import { Photo } from '../types';
import { CloseIcon } from './Icons';

interface PhotoDetailModalProps {
  photo: Photo;
  onClose: () => void;
  onUpdate: (updatedPhoto: Photo) => void;
}

const Tag: React.FC<{ tag: string; onRemove: () => void }> = ({ tag, onRemove }) => (
    <div className="bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full flex items-center">
        <span>{tag}</span>
        <button onClick={onRemove} className="ml-2 text-blue-200 hover:text-white" aria-label={`Remove tag ${tag}`}>
            &times;
        </button>
    </div>
);


export const PhotoDetailModal: React.FC<PhotoDetailModalProps> = ({ photo, onClose, onUpdate }) => {
    const [tags, setTags] = useState<string[]>(photo.tags || []);
    const [tagInput, setTagInput] = useState('');

    const handleAddTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim().toLowerCase())) {
            const newTags = [...tags, tagInput.trim().toLowerCase()];
            setTags(newTags);
            setTagInput('');
            onUpdate({ ...photo, tags: newTags });
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        const newTags = tags.filter(tag => tag !== tagToRemove);
        setTags(newTags);
        onUpdate({ ...photo, tags: newTags });
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-40" onClick={onClose}>
          <div className="bg-gray-800 rounded-lg shadow-2xl p-4 max-w-lg w-11/12" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={photo.imageSrc} alt="Captured moment" className="w-full h-auto object-contain rounded-md max-h-[60vh]" />
              <button
                onClick={onClose}
                className="absolute -top-3 -right-3 text-white bg-gray-700 rounded-full p-1 hover:bg-gray-600 transition-colors"
                aria-label="Close photo view"
              >
                <CloseIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="mt-4 text-gray-300 space-y-2">
              <p><strong>Captured:</strong> {new Date(photo.timestamp).toLocaleString()}</p>
              <p><strong>Location:</strong> {photo.location.lat.toFixed(6)}, {photo.location.lng.toFixed(6)}</p>
            </div>
            <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                    {tags.map(tag => (
                        <Tag key={tag} tag={tag} onRemove={() => handleRemoveTag(tag)} />
                    ))}
                    {tags.length === 0 && <p className="text-sm text-gray-500">No tags yet.</p>}
                </div>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add a tag..."
                        className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-blue-500 focus:border-blue-500"
                    />
                    <button onClick={handleAddTag} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500 transition-colors">Add</button>
                </div>
            </div>
          </div>
        </div>
    );
};
