import { getContent } from '@/lib/site';
import { slug as toSlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import Intro from '@/components/intro';
import { ServiceGrid, ContactSection } from '@/components/shared';
export async function generateMetadata({ params }) { const { areas } = await getContent(); const { slug } = await params; return { title: `Interior enquiries near ${areas.find(a => toSlug(a) === slug) || 'Bengaluru'}` }; }
export default async function Page({ params }) { const { areas } = await getContent(); const { slug } = await params; const area = areas.find(a => toSlug(a) === slug); if (!area)
    notFound(); return <><Intro tag="Area enquiries" title={`Planning interiors in ${area}?`} copy="Contact our Dommasandra studio to discuss your property, design requirements and site availability."/><section className="shell section"><ServiceGrid limit={6}/></section><ContactSection /></>; }
