'use client';

import React from 'react';
import { HouseholdData } from '@/lib/validations/wizard';

interface HouseholdStepProps {
  data: HouseholdData;
  onChange: (data: HouseholdData) => void;
  errors: Record<string, string>;
}

export function HouseholdStep({ data, onChange, errors }: HouseholdStepProps) {
  const householdSize = data.infants + data.children + data.adults + data.seniors;

  const updateCount = (field: keyof HouseholdData, value: number) => {
    onChange({ ...data, [field]: Math.max(0, value) });
  };

  const addCondition = (condition: string) => {
    if (!data.medicalConditions?.includes(condition)) {
      onChange({
        ...data,
        medicalConditions: [...(data.medicalConditions || []), condition],
      });
    }
  };

  const removeCondition = (condition: string) => {
    onChange({
      ...data,
      medicalConditions: data.medicalConditions?.filter((c) => c !== condition) || [],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Household Composition</h2>
        <p className="text-gray-600 mb-4">
          Help us understand who lives in your household so we can tailor recommendations.
        </p>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Total household size:</strong> {householdSize} people
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 border border-gray-200 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">Infants (0-2)</label>
          <div className="flex items-center justify-center space-x-2">
            <button
              type="button"
              onClick={() => updateCount('infants', data.infants - 1)}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
            >
              -
            </button>
            <span className="w-8 text-center font-medium">{data.infants}</span>
            <button
              type="button"
              onClick={() => updateCount('infants', data.infants + 1)}
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-center p-4 border border-gray-200 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">Children (3-12)</label>
          <div className="flex items-center justify-center space-x-2">
            <button
              type="button"
              onClick={() => updateCount('children', data.children - 1)}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
            >
              -
            </button>
            <span className="w-8 text-center font-medium">{data.children}</span>
            <button
              type="button"
              onClick={() => updateCount('children', data.children + 1)}
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-center p-4 border border-gray-200 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">Adults (13-64)</label>
          <div className="flex items-center justify-center space-x-2">
            <button
              type="button"
              onClick={() => updateCount('adults', data.adults - 1)}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
            >
              -
            </button>
            <span className="w-8 text-center font-medium">{data.adults}</span>
            <button
              type="button"
              onClick={() => updateCount('adults', data.adults + 1)}
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-center p-4 border border-gray-200 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 mb-2">Seniors (65+)</label>
          <div className="flex items-center justify-center space-x-2">
            <button
              type="button"
              onClick={() => updateCount('seniors', data.seniors - 1)}
              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
            >
              -
            </button>
            <span className="w-8 text-center font-medium">{data.seniors}</span>
            <button
              type="button"
              onClick={() => updateCount('seniors', data.seniors + 1)}
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {errors.adults && (
        <p className="text-sm text-red-600">{errors.adults}</p>
      )}

      <div className="space-y-4">
        <h3 className="text-md font-medium text-gray-900">Medical Conditions</h3>
        <div className="flex flex-wrap gap-2">
          {['Diabetes', 'Heart Disease', 'Asthma', 'Hypertension', 'Pregnancy', 'Mobility Issues', 'Visual Impairment', 'Other'].map((condition) => (
            <button
              key={condition}
              type="button"
              onClick={() =>
                data.medicalConditions?.includes(condition)
                  ? removeCondition(condition)
                  : addCondition(condition)
              }
              className={`px-3 py-1 rounded-full text-sm ${
                data.medicalConditions?.includes(condition)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {condition}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-md font-medium text-gray-900">Pets</h3>
        <div className="flex flex-wrap gap-2">
          {['Dog', 'Cat', 'Bird', 'Fish', 'Other'].map((pet) => (
            <button
              key={pet}
              type="button"
              onClick={() =>
                data.pets?.includes(pet)
                  ? onChange({
                      ...data,
                      pets: data.pets?.filter((p) => p !== pet) || [],
                    })
                  : onChange({
                      ...data,
                      pets: [...(data.pets || []), pet],
                    })
              }
              className={`px-3 py-1 rounded-full text-sm ${
                data.pets?.includes(pet)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {pet}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
