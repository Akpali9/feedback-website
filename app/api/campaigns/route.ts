import { getCampaigns, createCampaign } from '@/lib/db';
import { getUserIdFromCookie } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const userId = await getUserIdFromCookie();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const campaigns = await getCampaigns(userId);
    return NextResponse.json({ campaigns });
  } catch (error) {
    console.error('[v0] Get campaigns error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserIdFromCookie();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, question } = await request.json();

    if (!title || !question) {
      return NextResponse.json(
        { error: 'Title and question are required' },
        { status: 400 }
      );
    }

    const campaign = await createCampaign(userId, title, question);

    return NextResponse.json({ campaign }, { status: 201 });
  } catch (error) {
    console.error('[v0] Create campaign error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
