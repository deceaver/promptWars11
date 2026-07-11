import { NextRequest, NextResponse } from 'next/server';
import { createShareLink, revokeShareLink } from '@/lib/services/sharing';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { userId } = body;

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID required' },
        { status: 400 }
      );
    }

    const token = await createShareLink(id, userId);

    return NextResponse.json({
      success: true,
      shareUrl: `/s/${token}`,
      token,
    });
  } catch (error) {
    console.error('Create share link error:', error);
    return NextResponse.json(
      { error: 'Failed to create share link' },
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
    const body = await request.json();
    const { token, userId } = body;

    if (!userId || !token) {
      return NextResponse.json(
        { error: 'User ID and token required' },
        { status: 400 }
      );
    }

    // Verify ownership before revoking
    const share = await prisma.planShare.findFirst({
      where: { planId: id },
      include: { plan: { select: { userId: true } } },
    });

    if (!share || share.plan.userId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    await revokeShareLink(token);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Revoke share link error:', error);
    return NextResponse.json(
      { error: 'Failed to revoke share link' },
      { status: 500 }
    );
  }
}
