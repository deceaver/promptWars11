import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { regenerateSection } from '@/lib/services/plan-generator';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { section, userId } = body;

    if (!section) {
      return NextResponse.json(
        { error: 'Section name required' },
        { status: 400 }
      );
    }

    // Verify ownership
    const plan = await prisma.plan.findUnique({
      where: { id },
      select: { userId: true, planJson: true, wizardDataJson: true, version: true },
    });

    if (!plan) {
      return NextResponse.json(
        { error: 'Plan not found' },
        { status: 404 }
      );
    }

    if (plan.userId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const currentPlan = plan.planJson as Record<string, unknown>;
    const wizardData = plan.wizardDataJson as Record<string, unknown>;

    // Regenerate the specified section
    const updatedSection = await regenerateSection(
      currentPlan as never,
      section as never,
      wizardData as never
    );

    // Update the plan with the new section
    const updatedPlan = {
      ...currentPlan,
      [section]: updatedSection,
    };

    const newVersion = plan.version + 1;

    await prisma.plan.update({
      where: { id },
      data: {
        planJson: updatedPlan,
        version: newVersion,
      },
    });

    // Create version record
    await prisma.planVersion.create({
      data: {
        planId: id,
        version: newVersion,
        planJson: updatedPlan,
        diffJson: {
          section,
          previousVersion: plan.version,
        },
        createdBy: userId,
      },
    });

    return NextResponse.json({
      success: true,
      section: updatedSection,
      version: newVersion,
    });
  } catch (error) {
    console.error('Regenerate section error:', error);
    return NextResponse.json(
      { error: 'Failed to regenerate section' },
      { status: 500 }
    );
  }
}
