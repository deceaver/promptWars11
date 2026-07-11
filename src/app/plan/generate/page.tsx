'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { WizardLayout } from '@/components/wizard/WizardLayout';
import { LocationStep } from '@/components/wizard/LocationStep';
import { DwellingStep } from '@/components/wizard/DwellingStep';
import { HouseholdStep } from '@/components/wizard/HouseholdStep';
import { VulnerabilityStep } from '@/components/wizard/VulnerabilityStep';
import { ResourcesStep } from '@/components/wizard/ResourcesStep';
import { PreferencesStep } from '@/components/wizard/PreferencesStep';
import {
  WizardData,
  LocationData,
  DwellingData,
  HouseholdData,
  VulnerabilityData,
  ResourcesData,
  PreferencesData,
} from '@/lib/validations/wizard';

const initialData: WizardData = {
  location: {
    name: '',
    lat: 0,
    lng: 0,
    address: '',
  },
  dwelling: {
    type: 'apartment',
    ownership: 'owned',
    floor: 0,
    hasElevator: false,
    hasBasement: false,
    hasOutdoorSpace: false,
  },
  household: {
    infants: 0,
    children: 0,
    adults: 1,
    seniors: 0,
    medicalConditions: [],
    disabilities: [],
    pets: [],
    livestock: [],
  },
  vulnerability: {
    floodHistory: 'never',
    landslideRisk: 'none',
    elevation: 'medium',
    drainageQuality: 'fair',
    backupPower: false,
    waterSupply: 'municipal',
  },
  resources: {
    vehicleIds: [],
    savingsLevel: 'medium',
    insurance: false,
    communityTies: 'moderate',
  },
  preferences: {
    language: 'en',
    alertChannels: ['push', 'email'],
    evacuationTrigger: 'warning',
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
  },
};

export default function PlanGeneratePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState<WizardData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!wizardData.location.name) newErrors.name = 'Location name is required';
        if (!wizardData.location.lat) newErrors.lat = 'Latitude is required';
        if (!wizardData.location.lng) newErrors.lng = 'Longitude is required';
        break;
      case 2:
        if (!wizardData.dwelling.type) newErrors.type = 'Dwelling type is required';
        if (!wizardData.dwelling.ownership) newErrors.ownership = 'Ownership is required';
        break;
      case 3:
        if (wizardData.household.adults < 1) newErrors.adults = 'At least one adult is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 6));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      // Save wizard data to localStorage for resume capability
      localStorage.setItem('planWizardData', JSON.stringify(wizardData));
      localStorage.setItem('planWizardStep', currentStep.toString());

      const response = await fetch('/api/plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          wizardData,
          userId: 'current-user-id', // TODO: Get from auth
          locationId: null,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan');
      }

      const data = await response.json();

      // Clear localStorage on success
      localStorage.removeItem('planWizardData');
      localStorage.removeItem('planWizardStep');

      // Redirect to plan dashboard
      router.push(`/plan/${data.plan.id}`);
    } catch (error) {
      console.error('Plan generation error:', error);
      alert('Failed to generate plan. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateLocation = (data: LocationData) => {
    setWizardData((prev) => ({ ...prev, location: data }));
  };

  const updateDwelling = (data: DwellingData) => {
    setWizardData((prev) => ({ ...prev, dwelling: data }));
  };

  const updateHousehold = (data: HouseholdData) => {
    setWizardData((prev) => ({ ...prev, household: data }));
  };

  const updateVulnerability = (data: VulnerabilityData) => {
    setWizardData((prev) => ({ ...prev, vulnerability: data }));
  };

  const updateResources = (data: ResourcesData) => {
    setWizardData((prev) => ({ ...prev, resources: data }));
  };

  const updatePreferences = (data: PreferencesData) => {
    setWizardData((prev) => ({ ...prev, preferences: data }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <LocationStep
            data={wizardData.location}
            onChange={updateLocation}
            errors={errors}
          />
        );
      case 2:
        return (
          <DwellingStep
            data={wizardData.dwelling}
            onChange={updateDwelling}
            errors={errors}
          />
        );
      case 3:
        return (
          <HouseholdStep
            data={wizardData.household}
            onChange={updateHousehold}
            errors={errors}
          />
        );
      case 4:
        return (
          <VulnerabilityStep
            data={wizardData.vulnerability}
            onChange={updateVulnerability}
            errors={errors}
          />
        );
      case 5:
        return (
          <ResourcesStep
            data={wizardData.resources}
            onChange={updateResources}
            errors={errors}
          />
        );
      case 6:
        return (
          <PreferencesStep
            data={wizardData.preferences}
            onChange={updatePreferences}
            errors={errors}
          />
        );
      default:
        return null;
    }
  };

  return (
    <WizardLayout
      currentStep={currentStep}
      totalSteps={6}
      onNext={handleNext}
      onPrev={handlePrev}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
    >
      {renderStep()}
    </WizardLayout>
  );
}
