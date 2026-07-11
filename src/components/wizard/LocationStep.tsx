'use client';

import React from 'react';
import { LocationData } from '@/lib/validations/wizard';

interface LocationStepProps {
  data: LocationData;
  onChange: (data: LocationData) => void;
  errors: Record<string, string>;
}

export function LocationStep({ data, onChange, errors }: LocationStepProps) {
  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onChange({
            ...data,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Location</h2>
        <p className="text-gray-600 mb-4">
          Enter your primary location for monsoon preparedness alerts and guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location Name *
          </label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            placeholder="e.g., Home, Office"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address (Optional)
          </label>
          <input
            type="text"
            value={data.address || ''}
            onChange={(e) => onChange({ ...data, address: e.target.value })}
            placeholder="Street address or area name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Latitude *
          </label>
          <input
            type="number"
            step="any"
            value={data.lat || ''}
            onChange={(e) => onChange({ ...data, lat: parseFloat(e.target.value) || 0 })}
            placeholder="e.g., 19.0760"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.lat ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.lat && (
            <p className="mt-1 text-sm text-red-600">{errors.lat}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Longitude *
          </label>
          <input
            type="number"
            step="any"
            value={data.lng || ''}
            onChange={(e) => onChange({ ...data, lng: parseFloat(e.target.value) || 0 })}
            placeholder="e.g., 72.8777"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.lng ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.lng && (
            <p className="mt-1 text-sm text-red-600">{errors.lng}</p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleGetCurrentLocation}
        className="flex items-center px-4 py-2 text-blue-600 hover:text-blue-700"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        Use my current location
      </button>
    </div>
  );
}
