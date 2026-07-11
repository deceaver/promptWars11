import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { wizardDataSchema } from '@/lib/validations/wizard';
import { generatePlan, calculateCompletenessScore } from '@/lib/services/plan-generator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { wizardData, userId, locationId } = body;

    // Validate wizard data
    const validatedData = wizardDataSchema.parse(wizardData);

    // Check rate limit (5 generations per day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayGenerations = await prisma.plan.count({
      where: {
        userId,
        createdAt: { gte: today },
      },
    });

    if (todayGenerations >= 5) {
      return NextResponse.json(
        { error: 'Daily plan generation limit reached (5 per day)' },
        { status: 429 }
      );
    }

    // Generate plan using NVIDIA AI
    const planData = await generatePlan(validatedData);
    const completenessScore = calculateCompletenessScore(planData);

    // Create or update location
    let location;
    if (locationId) {
      location = await prisma.location.findUnique({ where: { id: locationId } });
    } else {
      // Create new location
      location = await prisma.location.create({
        data: {
          userId,
          name: validatedData.location.name,
          lat: validatedData.location.lat,
          lng: validatedData.location.lng,
          address: validatedData.location.address,
          isPrimary: true,
        },
      });
    }

    if (!location) {
      return NextResponse.json(
        { error: 'Invalid location' },
        { status: 400 }
      );
    }

    // Check for existing primary plan at this location
    const existingPlan = await prisma.plan.findFirst({
      where: {
        userId,
        locationId: location.id,
        status: { in: ['draft', 'active'] },
      },
    });

    let plan;
    if (existingPlan) {
      // Update existing plan
      plan = await prisma.plan.update({
        where: { id: existingPlan.id },
        data: {
          wizardDataJson: JSON.stringify(validatedData),
          planJson: JSON.stringify(planData),
          completenessScore,
          version: existingPlan.version + 1,
          generatedAt: new Date(),
        },
      });

      // Create version record
      await prisma.planVersion.create({
        data: {
          planId: plan.id,
          version: plan.version,
          planJson: JSON.stringify(planData),
          createdBy: userId,
        },
      });
    } else {
      // Create new plan
      plan = await prisma.plan.create({
        data: {
          userId,
          locationId: location.id,
          wizardDataJson: JSON.stringify(validatedData),
          planJson: JSON.stringify(planData),
          completenessScore,
          status: 'active',
        },
      });

      // Create initial version
      await prisma.planVersion.create({
        data: {
          planId: plan.id,
          version: 1,
          planJson: JSON.stringify(planData),
          createdBy: userId,
        },
      });
    }

    return NextResponse.json({
      success: true,
      plan: {
        id: plan.id,
        version: plan.version,
        completenessScore: plan.completenessScore,
        status: plan.status,
        generatedAt: plan.generatedAt,
      },
    });
  } catch (error) {
    console.error('Plan generation error:', error);
    
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: 'Invalid wizard data', details: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate plan' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID required' },
        { status: 400 }
      );
    }

    const plans = await prisma.plan.findMany({
      where: { userId },
      include: {
        location: {
          select: { name: true, lat: true, lng: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return NextResponse.json({ plans });
  } catch (error) {
    console.error('Fetch plans error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch plans' },
      { status: 500 }
    );
  }
}
