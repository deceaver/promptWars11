import { WizardData } from '../validations/wizard';

interface PlanSection {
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
}

interface GeneratedPlan {
  timeline: PlanSection;
  supplies: PlanSection;
  evacuation: PlanSection;
  contacts: PlanSection;
  documents: PlanSection;
  medical: PlanSection;
  vehicles: PlanSection;
  home: PlanSection;
}

const SYSTEM_PROMPT = `You are an expert monsoon preparedness advisor. Generate a comprehensive 7-day household preparedness plan based on the user's profile. The plan must be practical, culturally appropriate, and actionable.

Output format: Return a JSON object with 8 sections: timeline, supplies, evacuation, contacts, documents, medical, vehicles, home. Each section should have:
- title: Section name
- content: Brief overview text
- items: Array of actionable items with id, text, priority (critical/high/medium/low), quantity (if applicable), deadline (if applicable), and notes

Consider:
- Local climate and monsoon patterns
- Household composition (elderly, children, medical needs)
- Dwelling type and vulnerabilities
- Available resources and vehicles
- Community support networks

Be specific with quantities (e.g., "3 days of water" = "12 liters per person per day × [household size]").
Include local suppliers and resources where possible.
Flag critical items that must be done immediately vs. those that can wait.`;

function buildPrompt(wizardData: WizardData): string {
  const { location, dwelling, household, vulnerability, resources, preferences } = wizardData;
  
  const householdSize = household.infants + household.children + household.adults + household.seniors;
  
  return `Generate a 7-day monsoon preparedness plan for:

LOCATION: ${location.name} (${location.lat}, ${location.lng})
${location.address ? `Address: ${location.address}` : ''}

DWELLING:
- Type: ${dwelling.type}
- Floor: ${dwelling.floor ?? 'N/A'}
- Ownership: ${dwelling.ownership}
- Has elevator: ${dwelling.hasElevator ? 'Yes' : 'No'}
- Has basement: ${dwelling.hasBasement ? 'Yes' : 'No'}
- Outdoor space: ${dwelling.hasOutdoorSpace ? 'Yes' : 'No'}

HOUSEHOLD (${householdSize} people):
- Infants: ${household.infants}
- Children: ${household.children}
- Adults: ${household.adults}
- Seniors: ${household.seniors}
- Medical conditions: ${household.medicalConditions?.join(', ') || 'None'}
- Disabilities: ${household.disabilities?.join(', ') || 'None'}
- Pets: ${household.pets?.join(', ') || 'None'}
- Livestock: ${household.livestock?.join(', ') || 'None'}

VULNERABILITY ASSESSMENT:
- Flood history: ${vulnerability.floodHistory}
- Landslide risk: ${vulnerability.landslideRisk}
- Elevation: ${vulnerability.elevation}
- Drainage quality: ${vulnerability.drainageQuality}
- Backup power available: ${vulnerability.backupPower ? 'Yes' : 'No'}
- Water supply: ${vulnerability.waterSupply}

RESOURCES:
- Savings level: ${resources.savingsLevel}
- Insurance: ${resources.insurance ? 'Yes' : 'No'}
- Community ties: ${resources.communityTies}
- Vehicles: ${resources.vehicleIds?.length ?? 0} registered

PREFERENCES:
- Language: ${preferences.language}
- Alert channels: ${preferences.alertChannels.join(', ')}
- Evacuation trigger: ${preferences.evacuationTrigger}

Current date: ${new Date().toISOString().split('T')[0]}

Generate the complete plan as JSON.`;
}

export async function generatePlan(wizardData: WizardData): Promise<GeneratedPlan> {
  const apiKey = process.env.NVIDIA_API_KEY;
  const apiUrl = process.env.NVIDIA_API_URL || 'https://integrate.api.nvidia.com/v1';
  const model = process.env.NVIDIA_MODEL || 'meta/llama-3.1-70b-instruct';

  if (!apiKey) {
    throw new Error('NVIDIA API key not configured');
  }

  const prompt = buildPrompt(wizardData);

  try {
    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 4096,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`NVIDIA API error: ${error}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content in API response');
    }

    const plan = JSON.parse(content) as GeneratedPlan;
    
    // Validate the plan structure
    validatePlanStructure(plan);
    
    return plan;
  } catch (error) {
    console.error('Plan generation error:', error);
    throw error;
  }
}

function validatePlanStructure(plan: GeneratedPlan): void {
  const requiredSections = ['timeline', 'supplies', 'evacuation', 'contacts', 'documents', 'medical', 'vehicles', 'home'];
  
  for (const section of requiredSections) {
    if (!plan[section as keyof GeneratedPlan]) {
      throw new Error(`Missing required section: ${section}`);
    }
  }
}

export function calculateCompletenessScore(plan: GeneratedPlan): number {
  const requiredSections = ['timeline', 'supplies', 'evacuation', 'contacts', 'documents', 'medical', 'vehicles', 'home'];
  let score = 0;
  
  for (const section of requiredSections) {
    const planSection = plan[section as keyof GeneratedPlan];
    if (planSection?.items && planSection.items.length > 0) {
      score += 12.5; // 100 / 8 sections = 12.5 per section
    }
  }
  
  return Math.round(score);
}

export async function regenerateSection(
  plan: GeneratedPlan,
  section: keyof GeneratedPlan,
  wizardData: WizardData
): Promise<PlanSection> {
  const apiKey = process.env.NVIDIA_API_KEY;
  const apiUrl = process.env.NVIDIA_API_URL || 'https://integrate.api.nvidia.com/v1';
  const model = process.env.NVIDIA_MODEL || 'meta/llama-3.1-70b-instruct';

  if (!apiKey) {
    throw new Error('NVIDIA API key not configured');
  }

  const currentSection = plan[section];
  const sectionPrompts: Record<keyof GeneratedPlan, string> = {
    timeline: 'daily task timeline for monsoon preparation',
    supplies: 'emergency supplies and quantities needed',
    evacuation: 'evacuation routes and procedures',
    contacts: 'emergency contact tree and phone numbers',
    documents: 'important documents to protect and backup',
    medical: 'medical and medication preparation plan',
    vehicles: 'vehicle readiness and protection plan',
    home: 'home hardening and protection steps',
  };

  const prompt = `Regenerate ONLY the "${sectionPrompts[section]}" section of this monsoon preparedness plan.
  
Current plan context:
- Location: ${wizardData.location.name}
- Household size: ${wizardData.household.adults + wizardData.household.children + wizardData.household.seniors + wizardData.household.infants}
- Dwelling type: ${wizardData.dwelling.type}

Current section content:
${JSON.stringify(currentSection, null, 2)}

Generate an improved version of this section. Return only the section object with title, content, and items array.`;

  try {
    const response = await fetch(`${apiUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are an expert monsoon preparedness advisor. Return only the requested section as JSON.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 2048,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to regenerate section');
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content in API response');
    }

    return JSON.parse(content) as PlanSection;
  } catch (error) {
    console.error('Section regeneration error:', error);
    throw error;
  }
}
