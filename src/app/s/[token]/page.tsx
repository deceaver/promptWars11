'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface SharedPlan {
  id: string;
  planJson: Record<string, unknown>;
  completenessScore: number;
  location: {
    name: string;
  };
  generatedAt: string;
}

interface SharedPlanViewProps {
  params: { token: string };
}

export default function SharedPlanViewPage({ params }: SharedPlanViewProps) {
  const router = useRouter();
  const [plan, setPlan] = useState<SharedPlan | null>(null);
  const [sharedBy, setSharedBy] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSharedPlan();
  }, [params.token]);

  const fetchSharedPlan = async () => {
    try {
      const response = await fetch(`/api/plans/shared/${params.token}`);
      if (!response.ok) {
        throw new Error('Invalid or expired share link');
      }
      const data = await response.json();
      setPlan(data.plan);
      setSharedBy(data.sharedBy);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load plan');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAsMyPlan = async () => {
    setIsSaving(true);
    try {
      // TODO: Implement save as my plan functionality
      alert('This feature will copy the plan to your account. Coming soon!');
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save plan. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading shared plan...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Plan Not Found</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!plan) {
    return null;
  }

  const planData = plan.planJson as Record<string, {
    title: string;
    content: string;
    items?: Array<{
      text: string;
      priority: string;
    }>;
  }>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {plan.location.name}
              </h1>
              <p className="text-gray-600">
                Shared by {sharedBy} • Generated {new Date(plan.generatedAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={handleSaveAsMyPlan}
              disabled={isSaving}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save as My Plan'}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Preparedness Plan Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{plan.completenessScore}%</p>
              <p className="text-sm text-gray-600">Completeness</p>
            </div>
            {Object.keys(planData).map((section) => (
              <div key={section} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-lg font-bold text-gray-900">
                  {planData[section]?.items?.length || 0}
                </p>
                <p className="text-sm text-gray-600 capitalize">{section}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sections */}
        {Object.entries(planData).map(([section, data]) => (
          <div key={section} className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize">{section}</h3>
            <p className="text-gray-600 mb-4">{data.content}</p>
            {data.items && data.items.length > 0 && (
              <ul className="space-y-2">
                {data.items.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className={`w-2 h-2 rounded-full mt-2 ${
                      item.priority === 'critical' ? 'bg-red-500' :
                      item.priority === 'high' ? 'bg-orange-500' :
                      item.priority === 'medium' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`} />
                    <span className="text-gray-700">{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          <p>This plan was generated by MonsoonWars</p>
          <p className="mt-1">Create your own personalized plan at monsoonwars.com</p>
        </div>
      </div>
    </div>
  );
}
