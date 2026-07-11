'use client';

import React from 'react';

interface VehicleItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
}

interface VehicleSection {
  title: string;
  content: string;
  items?: VehicleItem[];
}

interface VehicleReadinessProps {
  data: VehicleSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function VehicleReadiness({ data, onRegenerate, isRegenerating }: VehicleReadinessProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No vehicle data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Vehicle Plan'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Vehicle Readiness'}</h2>
          <p className="text-gray-600">{data.content}</p>
        </div>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {isRegenerating ? 'Regenerating...' : 'Regenerate'}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-700">
              <strong>Tip:</strong> Keep your vehicle fueled above half-tank during monsoon season. Know the safe parking spots in your area.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {data.items?.map((item, index) => (
          <div
            key={item.id || index}
            className={`p-4 rounded-lg border-l-4 ${
              item.priority === 'critical' ? 'bg-red-50 border-red-500' :
              item.priority === 'high' ? 'bg-orange-50 border-orange-500' :
              item.priority === 'medium' ? 'bg-yellow-50 border-yellow-500' :
              'bg-green-50 border-green-500'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                item.priority === 'critical' ? 'bg-red-600' :
                item.priority === 'high' ? 'bg-orange-600' :
                item.priority === 'medium' ? 'bg-yellow-600' : 'bg-green-600'
              }`}>
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.text}</p>
                {item.notes && (
                  <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
