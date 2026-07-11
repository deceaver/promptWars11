'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TimelineView } from '@/components/plan/TimelineView';
import { SupplyChecklist } from '@/components/plan/SupplyChecklist';
import { EvacuationView } from '@/components/plan/EvacuationView';
import { ContactTree } from '@/components/plan/ContactTree';
import { DocumentVault } from '@/components/plan/DocumentVault';
import { MedicalPlan } from '@/components/plan/MedicalPlan';
import { VehicleReadiness } from '@/components/plan/VehicleReadiness';
import { HomeHardening } from '@/components/plan/HomeHardening';

interface Plan {
  id: string;
  version: number;
  status: string;
  completenessScore: number;
  planJson: Record<string, unknown>;
  wizardDataJson: Record<string, unknown>;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  versions: Array<{
    id: string;
    version: number;
    createdAt: string;
  }>;
  generatedAt: string;
}

interface PlanDashboardProps {
  params: { id: string };
}

const tabs = [
  { id: 'timeline', label: 'Timeline', icon: '📅' },
  { id: 'supplies', label: 'Supplies', icon: '📦' },
  { id: 'evacuation', label: 'Evacuation', icon: '🏃' },
  { id: 'contacts', label: 'Contacts', icon: '📞' },
  { id: 'documents', label: 'Documents', icon: '📄' },
  { id: 'medical', label: 'Medical', icon: '💊' },
  { id: 'vehicles', label: 'Vehicles', icon: '🚗' },
  { id: 'home', label: 'Home', icon: '🏠' },
];

export default function PlanDashboardPage({ params }: PlanDashboardProps) {
  const router = useRouter();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [activeTab, setActiveTab] = useState('timeline');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    fetchPlan();
  }, [params.id]);

  const fetchPlan = async () => {
    try {
      const response = await fetch(`/api/plans/${params.id}`);
      if (!response.ok) {
        throw new Error('Plan not found');
      }
      const data = await response.json();
      setPlan(data.plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load plan');
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerateSection = async (section: string) => {
    setIsRegenerating(true);
    try {
      const response = await fetch(`/api/plans/${params.id}/regenerate-section`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          section,
          userId: 'current-user-id', // TODO: Get from auth
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to regenerate section');
      }

      const data = await response.json();
      
      // Update local plan data
      if (plan) {
        setPlan({
          ...plan,
          planJson: {
            ...plan.planJson,
            [section]: data.section,
          },
          version: data.version,
        });
      }
    } catch (err) {
      console.error('Regeneration error:', err);
      alert('Failed to regenerate section. Please try again.');
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleShare = async () => {
    try {
      const response = await fetch(`/api/plans/${params.id}/share`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'current-user-id', // TODO: Get from auth
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create share link');
      }

      const data = await response.json();
      
      // Copy share URL to clipboard
      const shareUrl = `${window.location.origin}${data.shareUrl}`;
      await navigator.clipboard.writeText(shareUrl);
      alert('Share link copied to clipboard!');
    } catch (err) {
      console.error('Share error:', err);
      alert('Failed to create share link. Please try again.');
    }
  };

  const renderTabContent = () => {
    if (!plan) return null;

    const planData = plan.planJson as Record<string, {
      title: string;
      content: string;
      items?: Array<{
        id: string;
        text: string;
        priority: 'critical' | 'high' | 'medium' | 'low';
        quantity?: number;
        deadline?: string;
        notes?: string;
      }>;
    }>;

    switch (activeTab) {
      case 'timeline':
        return (
          <TimelineView
            data={planData.timeline}
            onRegenerate={() => handleRegenerateSection('timeline')}
            isRegenerating={isRegenerating}
          />
        );
      case 'supplies':
        return (
          <SupplyChecklist
            data={planData.supplies}
            onRegenerate={() => handleRegenerateSection('supplies')}
            isRegenerating={isRegenerating}
          />
        );
      case 'evacuation':
        return (
          <EvacuationView
            data={planData.evacuation}
            onRegenerate={() => handleRegenerateSection('evacuation')}
            isRegenerating={isRegenerating}
          />
        );
      case 'contacts':
        return (
          <ContactTree
            data={planData.contacts}
            onRegenerate={() => handleRegenerateSection('contacts')}
            isRegenerating={isRegenerating}
          />
        );
      case 'documents':
        return (
          <DocumentVault
            data={planData.documents}
            onRegenerate={() => handleRegenerateSection('documents')}
            isRegenerating={isRegenerating}
          />
        );
      case 'medical':
        return (
          <MedicalPlan
            data={planData.medical}
            onRegenerate={() => handleRegenerateSection('medical')}
            isRegenerating={isRegenerating}
          />
        );
      case 'vehicles':
        return (
          <VehicleReadiness
            data={planData.vehicles}
            onRegenerate={() => handleRegenerateSection('vehicles')}
            isRegenerating={isRegenerating}
          />
        );
      case 'home':
        return (
          <HomeHardening
            data={planData.home}
            onRegenerate={() => handleRegenerateSection('home')}
            isRegenerating={isRegenerating}
          />
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your plan...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => router.push('/plan/generate')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create New Plan
          </button>
        </div>
      </div>
    );
  }

  if (!plan) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {plan.location.name}
              </h1>
              <p className="text-gray-600">
                Version {plan.version} • Generated {new Date(plan.generatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Completeness</p>
                <p className="text-2xl font-bold text-blue-600">
                  {plan.completenessScore}%
                </p>
              </div>
              <button
                onClick={handleShare}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Share
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {renderTabContent()}
      </div>
    </div>
  );
}
