import { NextResponse } from 'next/server';
import { accessKey, equal, requestIP, sameOrigin, signIn, throttle } from '@/lib/auth';
export async function POST(req) { if (!sameOrigin(req))
    return NextResponse.json({ error: 'Invalid request' }, { status: 403 }); try {
    const { key, password, role } = await req.json();
    if (typeof key !== 'string' || !accessKey(key) || typeof password !== 'string' || password.length > 500 || !['owner', 'staff'].includes(role))
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    if (!await throttle('login:' + requestIP(req), 8, 15))
        return NextResponse.json({ error: 'Too many attempts. Try again later.' }, { status: 429 });
    const secret = role === 'owner' ? process.env.ADMIN_OWNER_PASSWORD : process.env.ADMIN_STAFF_PASSWORD;
    if (!secret || secret.length < 12 || !equal(secret, password))
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    await signIn(role);
    return NextResponse.json({ ok: true });
}
catch {
    return NextResponse.json({ error: 'Login unavailable. Check database configuration.' }, { status: 503 });
} }
