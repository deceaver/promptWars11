'use client';

import React from 'react';

interface EvacuationItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
}

interface EvacuationSection {
  title: string;
  content: string;
  items?: EvacuationItem[];
}

interface EvacuationViewProps {
  data: EvacuationSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function EvacuationView({ data, onRegenerate, isRegenerating }: EvacuationViewProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No evacuation data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Evacuation Plan'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Evacuation'}</h2>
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

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Important:</strong> Know your evacuation routes before monsoon season. Practice them with your family.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {data.items?.map((item, index) => (
          <div
            key={item.id || index}
            className="p-4 bg-white border border-gray-200 rounded-lg"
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
