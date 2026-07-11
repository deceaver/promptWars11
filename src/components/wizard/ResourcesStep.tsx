'use client';

import React from 'react';
import { ResourcesData } from '@/lib/validations/wizard';

interface ResourcesStepProps {
  data: ResourcesData;
  onChange: (data: ResourcesData) => void;
  errors: Record<string, string>;
}

const savingsOptions = [
  { value: 'none', label: 'No savings' },
  { value: 'low', label: 'Low (1-2 weeks expenses)' },
  { value: 'medium', label: 'Medium (1-2 months expenses)' },
  { value: 'high', label: 'High (3+ months expenses)' },
];

const communityTiesOptions = [
  { value: 'none', label: 'No community ties' },
  { value: 'weak', label: 'Weak (know a few neighbors)' },
  { value: 'moderate', label: 'Moderate (active in local group)' },
  { value: 'strong', label: 'Strong (community leader/organizer)' },
];

export function ResourcesStep({ data, onChange, errors }: ResourcesStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Resources & Support</h2>
        <p className="text-gray-600 mb-4">
          Tell us about your available resources and community support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Savings Level *
          </label>
          <select
            value={data.savingsLevel}
            onChange={(e) => onChange({ ...data, savingsLevel: e.target.value as ResourcesData['savingsLevel'] })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.savingsLevel ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {savingsOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.savingsLevel && (
            <p className="mt-1 text-sm text-red-600">{errors.savingsLevel}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Community Ties *
          </label>
          <select
            value={data.communityTies}
            onChange={(e) => onChange({ ...data, communityTies: e.target.value as ResourcesData['communityTies'] })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.communityTies ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {communityTiesOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.communityTies && (
            <p className="mt-1 text-sm text-red-600">{errors.communityTies}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
          <input
            type="checkbox"
            checked={data.insurance}
            onChange={(e) => onChange({ ...data, insurance: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <div>
            <span className="text-sm font-medium text-gray-700">Have insurance coverage</span>
            <p className="text-xs text-gray-500">Flood, property, or disaster insurance</p>
          </div>
        </label>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              If you have vehicles registered in your profile, they will automatically be included in your preparedness plan for evacuation capacity and protection planning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
