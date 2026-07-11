import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const plan = await prisma.plan.findUnique({
      where: { id },
      include: {
        location: true,
        versions: {
          orderBy: { version: 'desc' },
          take: 10,
        },
      },
    });

    if (!plan) {
      return NextResponse.json(
        { error: 'Plan not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ plan });
  } catch (error) {
    console.error('Fetch plan error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch plan' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { planJson, wizardDataJson, status, userId } = body;

    // Verify ownership
    const existingPlan = await prisma.plan.findUnique({
      where: { id },
      select: { userId: true, version: true },
    });

    if (!existingPlan) {
      return NextResponse.json(
        { error: 'Plan not found' },
        { status: 404 }
      );
    }

    if (existingPlan.userId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const updateData: Record<string, unknown> = {};

    if (planJson) {
      updateData.planJson = planJson;
      updateData.version = existingPlan.version + 1;
    }

    if (wizardDataJson) {
      updateData.wizardDataJson = wizardDataJson;
    }

    if (status) {
      updateData.status = status;
    }

    const updatedPlan = await prisma.plan.update({
      where: { id },
      data: updateData,
    });

    // Create version record if plan was updated
    if (planJson) {
      await prisma.planVersion.create({
        data: {
          planId: id,
          version: updatedPlan.version,
          planJson,
          createdBy: userId,
        },
      });
    }

    return NextResponse.json({ plan: updatedPlan });
  } catch (error) {
    console.error('Update plan error:', error);
    return NextResponse.json(
      { error: 'Failed to update plan' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID required' },
        { status: 400 }
      );
    }

    const plan = await prisma.plan.findUnique({
      where: { id },
      select: { userId: true },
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

    // Soft delete - archive the plan
    await prisma.plan.update({
      where: { id },
      data: { status: 'archived' },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete plan error:', error);
    return NextResponse.json(
      { error: 'Failed to delete plan' },
      { status: 500 }
    );
  }
}
