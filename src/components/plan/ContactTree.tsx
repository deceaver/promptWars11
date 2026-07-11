'use client';

import React from 'react';

interface ContactItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
}

interface ContactSection {
  title: string;
  content: string;
  items?: ContactItem[];
}

interface ContactTreeProps {
  data: ContactSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function ContactTree({ data, onRegenerate, isRegenerating }: ContactTreeProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No contact data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Contacts'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Emergency Contacts'}</h2>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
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

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Quick Reference</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-blue-600 font-medium">Police</p>
            <p className="text-gray-900">100 / 911</p>
          </div>
          <div>
            <p className="text-blue-600 font-medium">Fire</p>
            <p className="text-gray-900">101 / 911</p>
          </div>
          <div>
            <p className="text-blue-600 font-medium">Ambulance</p>
            <p className="text-gray-900">108 / 911</p>
          </div>
          <div>
            <p className="text-blue-600 font-medium">Disaster</p>
            <p className="text-gray-900">1070 / 911</p>
          </div>
        </div>
      </div>
    </div>
  );
}
