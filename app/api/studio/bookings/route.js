import { NextResponse } from 'next/server';
import { sameOrigin, session } from '@/lib/auth';
import { db } from '@/lib/db';
import { ObjectId } from 'mongodb';
import { z } from 'zod';
const schema = z.object({ id: z.string().regex(/^[a-f0-9]{24}$/), status: z.enum(['New', 'Contacted', 'Consultation scheduled', 'Converted', 'Closed']), notes: z.string().max(3000) });
export async function PATCH(req) { try {
    if (!sameOrigin(req) || !await session())
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    const p = schema.safeParse(await req.json());
    if (!p.success)
        return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    const { id, ...data } = p.data;
    const result = await (await db()).collection('bookings').updateOne({ _id: new ObjectId(id) }, { $set: { ...data, updatedAt: new Date() } });
    return NextResponse.json({ ok: !!result.matchedCount }, { status: result.matchedCount ? 200 : 404 });
}
catch {
    return NextResponse.json({ error: 'Unable to update booking' }, { status: 500 });
} }
