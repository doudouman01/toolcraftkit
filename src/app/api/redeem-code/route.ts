import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { code, userId } = await req.json();

    if (!code || !userId) {
      return NextResponse.json({ error: 'Missing code or user' }, { status: 400 });
    }

    // Promo codes from environment variable
    // Format: CODE1:plan:duration,CODE2:plan:duration
    // plan = monthly | annual
    // duration = forever | number of days
    // Example: FRIEND100:annual:forever,TRIAL30:monthly:30
    const promoCodes = process.env.PROMO_CODES || '';
    const codeEntries = promoCodes.split(',').filter(Boolean);

    let matchedEntry: { plan: string; duration: string } | null = null;

    for (const entry of codeEntries) {
      const [promoCode, plan, duration] = entry.trim().split(':');
      if (promoCode.toUpperCase() === code.trim().toUpperCase()) {
        matchedEntry = { plan: plan || 'annual', duration: duration || 'forever' };
        break;
      }
    }

    if (!matchedEntry) {
      return NextResponse.json({ error: 'Invalid promo code' }, { status: 400 });
    }

    const supabase = createServiceClient();

    // Check user exists
    const { data: profile } = await supabase
      .from('profiles')
      .select('id, subscription_status')
      .eq('id', userId)
      .single();

    if (!profile) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (profile.subscription_status === 'active') {
      return NextResponse.json({ error: 'Already a Pro member' }, { status: 400 });
    }

    // Calculate expiration
    let periodEnd: string | null = null;
    if (matchedEntry.duration !== 'forever') {
      const days = parseInt(matchedEntry.duration, 10);
      if (!isNaN(days)) {
        const end = new Date();
        end.setDate(end.getDate() + days);
        periodEnd = end.toISOString();
      }
    }

    // Activate Pro
    await supabase.from('profiles').update({
      subscription_status: 'active',
      subscription_plan: matchedEntry.plan,
      subscription_id: `promo_${code.trim().toUpperCase()}`,
      current_period_end: periodEnd,
    }).eq('id', userId);

    return NextResponse.json({
      success: true,
      plan: matchedEntry.plan,
      duration: matchedEntry.duration,
    });
  } catch (err: any) {
    console.error('Redeem code error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
