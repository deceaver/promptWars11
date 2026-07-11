'use client';

import React from 'react';
import { PreferencesData } from '@/lib/validations/wizard';

interface PreferencesStepProps {
  data: PreferencesData;
  onChange: (data: PreferencesData) => void;
  errors: Record<string, string>;
}

const languages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'bn', label: 'Bengali' },
  { value: 'tl', label: 'Tagalog' },
  { value: 'es', label: 'Spanish' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'fr', label: 'French' },
  { value: 'ar', label: 'Arabic' },
  { value: 'sw', label: 'Swahili' },
  { value: 'vi', label: 'Vietnamese' },
];

const evacuationTriggerOptions = [
  { value: 'watch', label: 'Watch (prepare to evacuate)' },
  { value: 'warning', label: 'Warning (evacuate immediately)' },
  { value: 'nowcast', label: 'Nowcast (imminent danger)' },
];

const alertChannelOptions = [
  { value: 'push', label: 'Push Notifications' },
  { value: 'email', label: 'Email' },
  { value: 'in_app', label: 'In-App Alerts' },
  { value: 'sms', label: 'SMS (Coming Soon)' },
];

export function PreferencesStep({ data, onChange, errors }: PreferencesStepProps) {
  const toggleChannel = (channel: string) => {
    const channels = data.alertChannels || [];
    if (channels.includes(channel as PreferencesData['alertChannels'][number])) {
      onChange({
        ...data,
        alertChannels: channels.filter((c) => c !== channel) as PreferencesData['alertChannels'],
      });
    } else {
      onChange({
        ...data,
        alertChannels: [...channels, channel] as PreferencesData['alertChannels'],
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h2>
        <p className="text-gray-600 mb-4">
          Customize how you receive alerts and your preferred language.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Preferred Language *
          </label>
          <select
            value={data.language}
            onChange={(e) => onChange({ ...data, language: e.target.value })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.language ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          {errors.language && (
            <p className="mt-1 text-sm text-red-600">{errors.language}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Evacuation Trigger *
          </label>
          <select
            value={data.evacuationTrigger}
            onChange={(e) => onChange({ ...data, evacuationTrigger: e.target.value as PreferencesData['evacuationTrigger'] })}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.evacuationTrigger ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            {evacuationTriggerOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.evacuationTrigger && (
            <p className="mt-1 text-sm text-red-600">{errors.evacuationTrigger}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-md font-medium text-gray-900">Alert Channels *</h3>
        <p className="text-sm text-gray-600">Select how you want to receive alerts:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {alertChannelOptions.map((channel) => (
            <label
              key={channel.value}
              className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer ${
                data.alertChannels?.includes(channel.value as PreferencesData['alertChannels'][number])
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:bg-gray-50'
              } ${channel.value === 'sms' ? 'opacity-50' : ''}`}
            >
              <input
                type="checkbox"
                checked={data.alertChannels?.includes(channel.value as PreferencesData['alertChannels'][number]) || false}
                onChange={() => toggleChannel(channel.value)}
                disabled={channel.value === 'sms'}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{channel.label}</span>
              {channel.value === 'sms' && (
                <span className="text-xs text-gray-500">(Coming Soon)</span>
              )}
            </label>
          ))}
        </div>
        {errors.alertChannels && (
          <p className="text-sm text-red-600">{errors.alertChannels}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quiet Hours Start
          </label>
          <input
            type="time"
            value={data.quietHoursStart || '22:00'}
            onChange={(e) => onChange({ ...data, quietHoursStart: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">No alerts during this time (except emergencies)</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quiet Hours End
          </label>
          <input
            type="time"
            value={data.quietHoursEnd || '07:00'}
            onChange={(e) => onChange({ ...data, quietHoursEnd: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">Resume alerts after this time</p>
        </div>
      </div>
    </div>
  );
}
