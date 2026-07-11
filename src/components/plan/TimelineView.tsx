'use client';

import React from 'react';

interface TimelineItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  quantity?: number;
  deadline?: string;
  notes?: string;
}

interface TimelineSection {
  title: string;
  content: string;
  items?: TimelineItem[];
}

interface TimelineViewProps {
  data: TimelineSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

const priorityColors = {
  critical: 'bg-red-100 border-red-500 text-red-800',
  high: 'bg-orange-100 border-orange-500 text-orange-800',
  medium: 'bg-yellow-100 border-yellow-500 text-yellow-800',
  low: 'bg-green-100 border-green-500 text-green-800',
};

const priorityLabels = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export function TimelineView({ data, onRegenerate, isRegenerating }: TimelineViewProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No timeline data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Timeline'}
        </button>
      </div>
    );
  }

  const sortedItems = [...data.items].sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Timeline'}</h2>
          <p className="text-gray-600">{data.content}</p>
        </div>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          {isRegenerating ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Regenerating...
            </span>
          ) : (
            'Regenerate'
          )}
        </button>
      </div>

      <div className="space-y-4">
        {sortedItems.map((item, index) => (
          <div
            key={item.id || index}
            className={`p-4 rounded-lg border-l-4 ${priorityColors[item.priority]}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-white bg-opacity-50">
                    {priorityLabels[item.priority]}
                  </span>
                  {item.deadline && (
                    <span className="text-sm text-gray-600">
                      ⏰ {item.deadline}
                    </span>
                  )}
                </div>
                <p className="font-medium">{item.text}</p>
                {item.quantity && (
                  <p className="text-sm mt-1">Quantity: {item.quantity}</p>
                )}
                {item.notes && (
                  <p className="text-sm mt-1 text-gray-600">{item.notes}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
