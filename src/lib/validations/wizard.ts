import { z } from 'zod';

// Step 1: Location
export const locationSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  address: z.string().optional(),
  name: z.string().min(1, 'Location name is required'),
});

// Step 2: Dwelling
export const dwellingSchema = z.object({
  type: z.enum(['apartment', 'independent_house', 'slum_informal', 'other']),
  floor: z.number().min(0).max(100).optional(),
  ownership: z.enum(['owned', 'rented', 'other']),
  hasElevator: z.boolean().optional(),
  hasBasement: z.boolean().optional(),
  hasOutdoorSpace: z.boolean().optional(),
});

// Step 3: Household
export const householdSchema = z.object({
  infants: z.number().min(0).max(20),
  children: z.number().min(0).max(20),
  adults: z.number().min(1).max(50),
  seniors: z.number().min(0).max(20),
  medicalConditions: z.array(z.string()).optional(),
  disabilities: z.array(z.string()).optional(),
  pets: z.array(z.string()).optional(),
  livestock: z.array(z.string()).optional(),
});

// Step 4: Vulnerability
export const vulnerabilitySchema = z.object({
  floodHistory: z.enum(['never', 'once', 'multiple']),
  landslideRisk: z.enum(['none', 'low', 'medium', 'high']),
  elevation: z.enum(['low', 'medium', 'high']),
  drainageQuality: z.enum(['poor', 'fair', 'good', 'excellent']),
  backupPower: z.boolean(),
  waterSupply: z.enum(['municipal', 'well', 'both', 'none']),
});

// Step 5: Resources
export const resourcesSchema = z.object({
  vehicleIds: z.array(z.string()).optional(),
  savingsLevel: z.enum(['none', 'low', 'medium', 'high']),
  insurance: z.boolean(),
  communityTies: z.enum(['none', 'weak', 'moderate', 'strong']),
});

// Step 6: Preferences
export const preferencesSchema = z.object({
  language: z.string().default('en'),
  alertChannels: z.array(z.enum(['push', 'email', 'in_app', 'sms'])),
  evacuationTrigger: z.enum(['watch', 'warning', 'nowcast']),
  quietHoursStart: z.string().optional(),
  quietHoursEnd: z.string().optional(),
});

// Complete Wizard Data
export const wizardDataSchema = z.object({
  location: locationSchema,
  dwelling: dwellingSchema,
  household: householdSchema,
  vulnerability: vulnerabilitySchema,
  resources: resourcesSchema,
  preferences: preferencesSchema,
});

export type LocationData = z.infer<typeof locationSchema>;
export type DwellingData = z.infer<typeof dwellingSchema>;
export type HouseholdData = z.infer<typeof householdSchema>;
export type VulnerabilityData = z.infer<typeof vulnerabilitySchema>;
export type ResourcesData = z.infer<typeof resourcesSchema>;
export type PreferencesData = z.infer<typeof preferencesSchema>;
export type WizardData = z.infer<typeof wizardDataSchema>;
