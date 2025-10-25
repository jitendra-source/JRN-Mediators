import React from 'react';
import { CloseIcon } from './Icons';

interface FilterPanelProps {
  onClose: () => void;
  filters: { query: string; startDate: string; endDate: string; };
  onFilterChange: (filters: { query: string; startDate: string; endDate: string; }) => void;
  onClear: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ onClose, filters, onFilterChange, onClear }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-y-0 right-0 bg-gray-900/90 backdrop-blur-md z-30 w-full max-w-sm p-6 shadow-2xl animate-slide-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Filter Photos</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close filters">
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="query" className="block text-sm font-medium text-gray-300 mb-2">Search by Tag</label>
          <input
            type="text"
            id="query"
            name="query"
            value={filters.query}
            onChange={handleChange}
            placeholder="e.g., trip, beach, food"
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Date Range</label>
          <div className="flex items-center space-x-2">
            <input
              type="date"
              name="startDate"
              value={filters.startDate}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            />
            <span className="text-gray-400">to</span>
            <input
              type="date"
              name="endDate"
              value={filters.endDate}
              onChange={handleChange}
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
            <button
                onClick={onClear}
                className="text-sm text-gray-400 hover:text-white hover:underline transition-colors"
            >
                Clear Filters
            </button>
        </div>
      </div>
    </div>
  );
};
