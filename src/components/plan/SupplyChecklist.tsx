'use client';

import React, { useState } from 'react';

interface SupplyItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  quantity?: number;
  notes?: string;
}

interface SupplySection {
  title: string;
  content: string;
  items?: SupplyItem[];
}

interface SupplyChecklistProps {
  data: SupplySection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

const priorityColors = {
  critical: 'bg-red-100 border-red-500',
  high: 'bg-orange-100 border-orange-500',
  medium: 'bg-yellow-100 border-yellow-500',
  low: 'bg-green-100 border-green-500',
};

export function SupplyChecklist({ data, onRegenerate, isRegenerating }: SupplyChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No supply data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Supplies'}
        </button>
      </div>
    );
  }

  const toggleItem = (itemId: string) => {
    setCheckedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const sortedItems = [...data.items].sort((a, b) => {
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const progress = data.items.length > 0 
    ? Math.round((checkedItems.size / data.items.length) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Supplies'}</h2>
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

      {/* Progress Bar */}
      <div className="bg-gray-200 rounded-full h-4">
        <div
          className="bg-blue-600 h-4 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-gray-600 text-center">
        {checkedItems.size} of {data.items.length} items checked ({progress}%)
      </p>

      {/* Items */}
      <div className="space-y-3">
        {sortedItems.map((item, index) => (
          <div
            key={item.id || index}
            className={`p-4 rounded-lg border-l-4 ${priorityColors[item.priority]} ${
              checkedItems.has(item.id) ? 'opacity-50' : ''
            }`}
          >
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={checkedItems.has(item.id)}
                onChange={() => toggleItem(item.id)}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
              />
              <div className="flex-1">
                <p className={`font-medium ${checkedItems.has(item.id) ? 'line-through' : ''}`}>
                  {item.text}
                </p>
                {item.quantity && (
                  <p className="text-sm text-gray-600 mt-1">
                    Quantity needed: {item.quantity}
                  </p>
                )}
                {item.notes && (
                  <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                )}
              </div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
