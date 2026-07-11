import { NextRequest, NextResponse } from 'next/server';
import { validateShareLink } from '@/lib/services/sharing';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    // Validate the share token
    const { planId, valid } = await validateShareLink(token);

    if (!valid || !planId) {
      return NextResponse.json(
        { error: 'Invalid or expired share link' },
        { status: 404 }
      );
    }

    // Fetch the plan
    const plan = await prisma.plan.findUnique({
      where: { id: planId },
      include: {
        location: {
          select: { name: true },
        },
        user: {
          select: { name: true },
        },
      },
    });

    if (!plan) {
      return NextResponse.json(
        { error: 'Plan not found' },
        { status: 404 }
      );
    }

    // Return read-only plan data (no sensitive info)
    return NextResponse.json({
      plan: {
        id: plan.id,
        planJson: plan.planJson,
        completenessScore: plan.completenessScore,
        location: plan.location,
        generatedAt: plan.generatedAt,
      },
      sharedBy: plan.user.name,
    });
  } catch (error) {
    console.error('Fetch shared plan error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch shared plan' },
      { status: 500 }
    );
  }
}
