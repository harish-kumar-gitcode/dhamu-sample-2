import 'server-only';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { db } from './db';
export const cookieName = 'dhamu_session';
const hash = (s) => createHash('sha256').update(s).digest('hex');
export function equal(a, b) { return timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b))); }
export function accessKey(key) { return !!process.env.ADMIN_PATH_KEY && process.env.ADMIN_PATH_KEY.length >= 24 && equal(key, process.env.ADMIN_PATH_KEY); }
export async function signIn(role) { const token = randomBytes(32).toString('hex'); const expires = new Date(Date.now() + 8 * 3600_000); await (await db()).collection('sessions').insertOne({ token: hash(token), role, expires }); (await cookies()).set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', expires }); }
export async function session() { const token = (await cookies()).get(cookieName)?.value; if (!token || !process.env.MONGODB_URI)
    return null; const row = await (await db()).collection('sessions').findOne({ token: hash(token), expires: { $gt: new Date() } }); return row?.role === 'owner' || row?.role === 'staff' ? row.role : null; }
export async function signOut() { const jar = await cookies(); const token = jar.get(cookieName)?.value; if (token)
    await (await db()).collection('sessions').deleteOne({ token: hash(token) }); jar.delete(cookieName); }
export function sameOrigin(req) { const origin = req.headers.get('origin'); const expected = process.env.SITE_URL || new URL(req.url).origin; try {
    return !!origin && new URL(origin).origin === new URL(expected).origin;
}
catch {
    return false;
} }
export async function throttle(key, max, minutes) { const window = Math.floor(Date.now() / (minutes * 60_000)); const id = hash(`${key}:${window}`); const result = await (await db()).collection('limits').findOneAndUpdate({ _id: id }, { $inc: { count: 1 }, $setOnInsert: { expires: new Date((window + 2) * minutes * 60_000) } }, { upsert: true, returnDocument: 'after' }); return (result?.count ?? max + 1) <= max; }
export function requestIP(req) { return req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'; }
