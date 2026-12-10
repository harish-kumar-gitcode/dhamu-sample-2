import { NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/booking';
import { db } from '@/lib/db';
import { requestIP, sameOrigin, throttle } from '@/lib/auth';
import { randomBytes } from 'node:crypto';
export async function POST(req) { if (!sameOrigin(req))
    return NextResponse.json({ error: 'Invalid origin' }, { status: 403 }); try {
    if (Number(req.headers.get('content-length')) > 16000)
        return NextResponse.json({ error: 'Request too large' }, { status: 413 });
    const parsed = bookingSchema.safeParse(await req.json());
    if (!parsed.success)
        return NextResponse.json({ error: 'Please check your contact and property details.' }, { status: 400 });
    if (!await throttle('booking:' + requestIP(req), 10, 15))
        return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    const { website, ...data } = parsed.data;
    const reference = 'DI-' + randomBytes(6).toString('hex').toUpperCase();
    await (await db()).collection('bookings').insertOne({ ...data, reference, status: 'New', notes: '', createdAt: new Date(), updatedAt: new Date() });
    return NextResponse.json({ reference }, { status: 201 });
}
catch (e) {
    console.error('Booking failed', e);
    return NextResponse.json({ error: 'Booking is temporarily unavailable. Please contact the studio directly.' }, { status: 503 });
} }
