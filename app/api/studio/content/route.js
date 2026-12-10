import { NextResponse } from 'next/server';
import { sameOrigin, session } from '@/lib/auth';
import { contentSchema } from '@/lib/content';
import { db } from '@/lib/db';
export async function PUT(req) { try {
    if (!sameOrigin(req) || await session() !== 'owner')
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    if (Number(req.headers.get('content-length')) > 1000000)
        return NextResponse.json({ error: 'Too large' }, { status: 413 });
    const result = contentSchema.safeParse(await req.json());
    if (!result.success)
        return NextResponse.json({ error: result.error.issues.map(i => i.path.join('.') + ': ' + i.message).join('; ') }, { status: 400 });
    await (await db()).collection('site').updateOne({ key: 'main' }, { $set: { content: result.data, updatedAt: new Date() } }, { upsert: true });
    return NextResponse.json({ ok: true });
}
catch {
    return NextResponse.json({ error: 'Unable to save content' }, { status: 500 });
} }
