'use client';

import React from 'react';

interface MedicalItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  quantity?: number;
  notes?: string;
}

interface MedicalSection {
  title: string;
  content: string;
  items?: MedicalItem[];
}

interface MedicalPlanProps {
  data: MedicalSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function MedicalPlan({ data, onRegenerate, isRegenerating }: MedicalPlanProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No medical data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Medical Plan'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Medical Plan'}</h2>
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

      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">
              <strong>Important:</strong> Keep a 7-day supply of essential medications. Consult your doctor about emergency supplies.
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
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <p className="font-medium text-gray-900">{item.text}</p>
                  {item.quantity && (
                    <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded-full">
                      Qty: {item.quantity}
                    </span>
                  )}
                </div>
                {item.notes && (
                  <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">Medical Emergency Contacts</h3>
        <div className="space-y-2 text-sm">
          <p className="text-blue-700">
            <strong>Primary Care Physician:</strong> Keep their number handy
          </p>
          <p className="text-blue-700">
            <strong>Nearest Hospital:</strong> Know the route and have backup transportation
          </p>
          <p className="text-blue-700">
            <strong>Pharmacy:</strong> Have emergency contact for 24-hour pharmacies
          </p>
        </div>
      </div>
    </div>
  );
}
