import { NextResponse } from 'next/server';
import { sameOrigin, signOut } from '@/lib/auth';
export async function POST(req) { if (!sameOrigin(req))
    return NextResponse.json({ error: 'Invalid request' }, { status: 403 }); await signOut(); return NextResponse.json({ ok: true }); }
