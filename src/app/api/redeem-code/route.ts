import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  try {
    const { code, userId } = await req.json();

    if (!code || !userId) {
      return NextResponse.json({ error: 'Missing code or user' }, { status: 400 });
    }

    const supabase = createServiceClient();

    // Find the promo code in database
    const { data: promo } = await supabase
      .from('promo_codes')
      .select('*')
      .eq('code', code.trim().toUpperCase())
      .eq('active', true)
      .single();

    if (!promo) {
      return NextResponse.json({ error: 'Invalid promo code' }, { status: 400 });
    }

    // Check if max uses reached
    if (promo.current_uses >= promo.max_uses) {
      return NextResponse.json({ error: 'Code already used' }, { status: 400 });
    }

    // Check user exists and is not already Pro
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
    if (promo.duration !== 'forever') {
      const days = parseInt(promo.duration, 10);
      if (!isNaN(days)) {
        const end = new Date();
        end.setDate(end.getDate() + days);
        periodEnd = end.toISOString();
      }
    }

    // Activate Pro for the user
    await supabase.from('profiles').update({
      subscription_status: 'active',
      subscription_plan: promo.plan,
      subscription_id: `promo_${promo.code}`,
      current_period_end: periodEnd,
    }).eq('id', userId);

    // Increment usage counter and deactivate if max reached
    await supabase.from('promo_codes').update({
      current_uses: promo.current_uses + 1,
      active: (promo.current_uses + 1) < promo.max_uses,
    }).eq('id', promo.id);

    return NextResponse.json({
      success: true,
      plan: promo.plan,
      duration: promo.duration,
    });
  } catch (err: any) {
    console.error('Redeem code error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
