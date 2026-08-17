import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user || !data.session) {
      return NextResponse.json(
        { success: false, message: error?.message || 'Invalid email or password' },
        { status: 401 }
      );
    }

    const user = {
      id: data.user.id,
      email: data.user.email || '',
      name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
      role: data.user.user_metadata?.role || 'seeker',
      avatarUrl: data.user.user_metadata?.avatar_url,
      createdAt: data.user.created_at,
    };

    return NextResponse.json({
      success: true,
      data: {
        user,
        token: data.session.access_token,
        refreshToken: data.session.refresh_token,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message || 'Authentication error' },
      { status: 500 }
    );
  }
}
