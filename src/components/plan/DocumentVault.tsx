'use client';

import React from 'react';

interface DocumentItem {
  id: string;
  text: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
}

interface DocumentSection {
  title: string;
  content: string;
  items?: DocumentItem[];
}

interface DocumentVaultProps {
  data: DocumentSection;
  onRegenerate: () => void;
  isRegenerating: boolean;
}

export function DocumentVault({ data, onRegenerate, isRegenerating }: DocumentVaultProps) {
  if (!data || !data.items) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No document data available</p>
        <button
          onClick={onRegenerate}
          disabled={isRegenerating}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRegenerating ? 'Generating...' : 'Generate Document List'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{data.title || 'Document Vault'}</h2>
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
              <strong>Tip:</strong> Keep digital copies of important documents in a secure cloud service. Store physical copies in a waterproof container.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {data.items?.map((item, index) => (
          <div
            key={item.id || index}
            className="p-4 bg-white border border-gray-200 rounded-lg flex items-start space-x-3"
          >
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <p className="font-medium text-gray-900">{item.text}</p>
                <span className={`px-2 py-0.5 text-xs rounded-full ${
                  item.priority === 'critical' ? 'bg-red-100 text-red-800' :
                  item.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {item.priority}
                </span>
              </div>
              {item.notes && (
                <p className="text-sm text-gray-600 mt-1">{item.notes}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
