'use client';

import React from 'react';
import { DwellingData } from '@/lib/validations/wizard';

interface DwellingStepProps {
  data: DwellingData;
  onChange: (data: DwellingData) => void;
  errors: Record<string, string>;
}

const dwellingTypes = [
  { value: 'apartment', label: 'Apartment / Flat' },
  { value: 'independent_house', label: 'Independent House' },
  { value: 'slum_informal', label: 'Slum / Informal Housing' },
  { value: 'other', label: 'Other' },
];

const ownershipOptions = [
  { value: 'owned', label: 'Owned' },
  { value: 'rented', label: 'Rented' },
  { value: 'other', label: 'Other' },
];

export function DwellingStep({ data, onChange, errors }: DwellingStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Dwelling Information</h2>
        <p className="text-gray-600 mb-4">
          Tell us about your home to help us tailor your preparedness plan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Dwelling Type *
          </label>
          <select
            value={data.type}
            onChange={(e) => onChange({ ...data, type: e.target.value as DwellingData['type'] })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.type ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {dwellingTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.type && (
            <p className="mt-1 text-sm text-red-600">{errors.type}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ownership *
          </label>
          <select
            value={data.ownership}
            onChange={(e) => onChange({ ...data, ownership: e.target.value as DwellingData['ownership'] })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.ownership ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {ownershipOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.ownership && (
            <p className="mt-1 text-sm text-red-600">{errors.ownership}</p>
          )}
        </div>
      </div>

      {data.type === 'apartment' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Floor Number
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={data.floor ?? ''}
            onChange={(e) => onChange({ ...data, floor: parseInt(e.target.value) || 0 })}
            placeholder="e.g., 3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      )}

      <div className="space-y-4">
        <h3 className="text-md font-medium text-gray-900">Home Features</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={data.hasElevator || false}
              onChange={(e) => onChange({ ...data, hasElevator: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Has Elevator</span>
          </label>

          <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={data.hasBasement || false}
              onChange={(e) => onChange({ ...data, hasBasement: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Has Basement</span>
          </label>

          <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input
              type="checkbox"
              checked={data.hasOutdoorSpace || false}
              onChange={(e) => onChange({ ...data, hasOutdoorSpace: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Outdoor Space</span>
          </label>
        </div>
      </div>
    </div>
  );
}
