import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, role } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    const assignedRole = role === 'recruiter' ? 'recruiter' : 'seeker';
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role: assignedRole,
        },
      },
    });

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    if (!data.user) {
      return NextResponse.json(
        { success: false, message: 'Failed to create user account' },
        { status: 400 }
      );
    }

    const user = {
      id: data.user.id,
      email: data.user.email || email,
      name,
      role: assignedRole,
      createdAt: data.user.created_at,
    };

    return NextResponse.json({
      success: true,
      data: {
        user,
        token: data.session?.access_token || 'session_created',
        refreshToken: data.session?.refresh_token || '',
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message || 'Registration error' },
      { status: 500 }
    );
  }
}
