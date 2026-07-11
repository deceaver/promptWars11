'use client';

import React from 'react';

interface HomeItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
}

interface HomeSection {
  title: string;
  content: string;
  items?: HomeItem[];
}

interface HomeHardeningProps {
  data: HomeSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function HomeHardening({ data, onRegenerate, isRegenerating }: HomeHardeningProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No home hardening data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Home Plan'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Home Hardening'}</h2>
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
              <strong>Priority:</strong> Focus on critical items first. These can prevent major damage and keep your family safe.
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

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h3 className="font-medium text-gray-900 mb-2">DIY vs Professional</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-gray-700">DIY Tasks:</p>
            <ul className="mt-1 space-y-1 text-gray-600">
              <li>• Sandbag placement</li>
              <li>• Window sealing</li>
              <li>• Drain clearing</li>
              <li>• Emergency kit assembly</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-700">Professional Help:</p>
            <ul className="mt-1 space-y-1 text-gray-600">
              <li>• Electrical system inspection</li>
              <li>• Roof repairs</li>
              <li>• Structural assessment</li>
              <li>• Generator installation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
