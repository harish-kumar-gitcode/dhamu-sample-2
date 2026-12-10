import { notFound } from 'next/navigation';
import { accessKey, session } from '@/lib/auth';
import { db } from '@/lib/db';
import { getContent } from '@/lib/site';
import Studio from '@/components/studio';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Private studio', robots: { index: false, follow: false, nocache: true } };
export default async function Page({ params }) { const { key } = await params; if (!accessKey(key))
    notFound(); const role = await session(); const bookings = role ? (await (await db()).collection('bookings').find().sort({ createdAt: -1 }).limit(500).toArray()).map(b => ({ id: String(b._id), reference: String(b.reference), name: String(b.name), phone: String(b.phone), email: String(b.email || ''), location: String(b.location), property: String(b.property), package: String(b.package), service: String(b.service), budget: String(b.budget), timeline: String(b.timeline), requirements: String(b.requirements || ''), style: String(b.style || 'Not specified'), rooms: Array.isArray(b.rooms)?b.rooms.join(', '):'', propertyStage: String(b.propertyStage || 'Not specified'), status: String(b.status), notes: String(b.notes || ''), createdAt: new Date(b.createdAt).toISOString() })) : []; return <Studio key={role || "guest"} access={key} role={role} bookings={bookings} content={role === 'owner' ? await getContent() : null}/>; }
